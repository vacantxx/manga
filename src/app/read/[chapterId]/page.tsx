import Link from "next/link";
import { getChapterPages } from "@/lib/mangadex";

export default async function ReaderPage({ params }: { params: Promise<{ chapterId: string }> }) {
  const { chapterId } = await params;
  const { imageUrls } = await getChapterPages(chapterId);
  return (
    <main className="min-h-screen bg-black text-teal-200">
      <div className="mx-auto max-w-5xl px-2 md:px-4 py-4">
        <div className="mb-4 flex items-center justify-between">
          <Link href="/" className="text-teal-400 hover:underline">← На главную</Link>
          <span className="text-teal-300/70">Всего страниц: {imageUrls.length}</span>
        </div>
        <div className="space-y-2">
          {imageUrls.map((src, idx) => (
            <div key={src} className="relative w-full">
              {/* Using plain img for natural width in reader */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={src} alt={`Page ${idx + 1}`} className="w-full h-auto rounded-md border border-zinc-800" />
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}


