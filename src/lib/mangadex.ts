export type Manga = {
  id: string;
  type: string;
  attributes: {
    title: Record<string, string>;
    description?: Record<string, string>;
    tags?: Array<{ attributes: { name: Record<string, string> } }>;
    originalLanguage?: string;
    year?: number | null;
  };
  relationships?: Array<{
    id: string;
    type: string;
    attributes?: { fileName?: string };
  }>;
};

export type Chapter = {
  id: string;
  type: string;
  attributes: {
    chapter?: string | null;
    title?: string | null;
    translatedLanguage?: string;
    pages?: number;
    publishAt?: string;
  };
};

type MangaDexListResponse<T> = {
  result: string;
  response: string;
  data: T[];
  limit?: number;
  offset?: number;
  total?: number;
};

const BASE = "https://api.mangadex.org";

async function fetchJson<T>(url: string): Promise<T> {
  const res = await fetch(url, { next: { revalidate: 60 } });
  if (!res.ok) {
    throw new Error(`MangaDex request failed: ${res.status} ${res.statusText}`);
  }
  return (await res.json()) as T;
}

export function getLocalizedText(
  localized: Record<string, string> | undefined,
  preferred: string[] = ["ru", "en"]
): string {
  if (!localized) return "";
  for (const lang of preferred) {
    if (localized[lang]) return localized[lang];
  }
  const first = Object.values(localized)[0];
  return first ?? "";
}

export function getCoverUrl(manga: Manga, size: "256" | "512" | "original" = "512"): string | null {
  const cover = manga.relationships?.find((r) => r.type === "cover_art" && r.attributes?.fileName);
  if (!cover || !cover.attributes?.fileName) return null;
  const fileName = cover.attributes.fileName;
  const base = "https://uploads.mangadex.org/covers";
  const suffix = size === "original" ? fileName : `${fileName}.${size}.jpg`;
  return `${base}/${manga.id}/${suffix}`;
}

export async function getPopularManga(limit = 24): Promise<Manga[]> {
  const params = new URLSearchParams({
    limit: String(limit),
    "includes[]": "cover_art",
  });
  // Order by rating then followed count as fallback feel
  params.append("order[rating]", "desc");
  params.append("availableTranslatedLanguage[]", "ru");
  params.append("availableTranslatedLanguage[]", "en");

  const url = `${BASE}/manga?${params.toString()}`;
  const data = await fetchJson<MangaDexListResponse<Manga>>(url);
  return data.data;
}

export async function getMangaById(id: string): Promise<Manga | null> {
  const url = `${BASE}/manga/${id}?includes[]=cover_art`;
  const data = await fetchJson<{ result: string; data: Manga }>(url);
  return data?.data ?? null;
}

export async function getMangaChapters(
  mangaId: string,
  limit = 50
): Promise<Chapter[]> {
  const params = new URLSearchParams({
    limit: String(limit),
    manga: mangaId,
  });
  params.append("translatedLanguage[]", "ru");
  params.append("translatedLanguage[]", "en");
  params.append("order[chapter]", "asc");

  const url = `${BASE}/chapter?${params.toString()}`;
  const data = await fetchJson<MangaDexListResponse<Chapter>>(url);
  return data.data;
}

export async function getChapterPages(chapterId: string): Promise<{
  baseUrl: string;
  imageUrls: string[];
}> {
  const atHome = await fetchJson<{
    result: string;
    baseUrl: string;
    chapter: { hash: string; data: string[]; dataSaver: string[] };
  }>(`${BASE}/at-home/server/${chapterId}`);

  const { baseUrl, chapter } = atHome;
  const imageUrls = chapter.data.map((file) => `${baseUrl}/data/${chapter.hash}/${file}`);
  return { baseUrl, imageUrls };
}


