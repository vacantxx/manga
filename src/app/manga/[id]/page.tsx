import Image from "next/image";
import Link from "next/link";
import { getMangaById, getMangaChapters, getCoverUrl, getLocalizedText } from "@/lib/mangadex";

export default async function MangaPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const manga = await getMangaById(id);
  if (!manga) return <div className="p-8 text-teal-200">Манга не найдена</div>;
  const chapters = await getMangaChapters(id, 100);

  const title = getLocalizedText(manga.attributes.title);
  const cover = getCoverUrl(manga, "512");
  const description = getLocalizedText(manga.attributes.description);

  return (
    <main className="min-h-screen bg-black text-teal-200">
      <div className="mx-auto max-w-6xl px-4 py-6">
        <div className="flex gap-6">
          <div className="w-40 sm:w-56 shrink-0 relative aspect-[3/4] rounded-lg overflow-hidden border border-zinc-800">
            {cover && (
              <Image src={cover} alt={title} fill className="object-cover" />
            )}
          </div>
          <div className="flex-1">
            <h1 className="text-2xl md:text-3xl font-bold text-teal-400">{title}</h1>
            {description && (
              <p className="mt-2 text-teal-300/80 whitespace-pre-wrap">
                {description}
              </p>
            )}
          </div>
        </div>

        <h2 className="mt-8 mb-3 text-xl font-semibold text-teal-400">Главы</h2>
        <ul className="space-y-2">
          {chapters.map((ch) => (
            <li key={ch.id}>
              <Link
                href={`/read/${ch.id}`}
                className="block rounded-md bg-zinc-900 border border-zinc-800 hover:border-teal-500 px-4 py-3 transition"
              >
                Глава {ch.attributes.chapter ?? "?"}
                {ch.attributes.title ? `: ${ch.attributes.title}` : ""}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
}


