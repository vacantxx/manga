import Link from "next/link";
import Image from "next/image";
import { getPopularManga, getCoverUrl, getLocalizedText } from "@/lib/mangadex";

export const revalidate = 300;

export default async function HomePage() {
  const manga = await getPopularManga(24);

  return (
    <main className="min-h-screen bg-black text-teal-200">
      <section className="mx-auto max-w-7xl px-4 py-8">
        <h1 className="text-3xl md:text-4xl font-bold text-teal-400">Популярная манга</h1>
        <p className="text-sm text-teal-300/80 mt-1">Читай топовые тайтлы разных жанров</p>

        <div className="mt-8 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {manga.map((m) => {
            const title = getLocalizedText(m.attributes.title);
            const cover = getCoverUrl(m, "512");
            return (
              <Link
                key={m.id}
                href={`/manga/${m.id}`}
                className="group rounded-lg overflow-hidden bg-zinc-900 border border-zinc-800 hover:border-teal-500 transition-colors"
              >
                <div className="aspect-[3/4] relative">
                  {cover ? (
                    <Image
                      src={cover}
                      alt={title}
                      fill
                      className="object-cover group-hover:opacity-90"
                      sizes="(max-width: 768px) 50vw, (max-width: 1200px) 33vw, 16vw"
                    />
                  ) : (
                    <div className="w-full h-full bg-zinc-800" />
                  )}
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent p-2">
                    <h2 className="text-sm font-semibold line-clamp-2 text-teal-200">
                      {title}
                    </h2>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </section>
    </main>
  );
}

 
