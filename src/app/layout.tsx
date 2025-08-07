import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "AquaManga",
  description: "Чтение манги онлайн. Тёмная тема: чёрный + бирюза.",
};

import Link from "next/link";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased bg-black text-teal-200`}>
        <header className="border-b border-zinc-800 bg-zinc-950/80 backdrop-blur">
          <div className="mx-auto max-w-7xl px-4 py-4 flex items-center justify-between">
            <Link href="/" className="text-xl font-bold text-teal-400">AquaManga</Link>
            <nav className="text-sm text-teal-300/80">
              <Link href="/" className="hover:text-teal-400">Главная</Link>
            </nav>
          </div>
        </header>
        {children}
        <footer className="mt-12 border-t border-zinc-800 bg-zinc-950/80">
          <div className="mx-auto max-w-7xl px-4 py-6 text-teal-300/70">
            Данные манги предоставлены через публичный API MangaDex. Изображения и главы загружаются напрямую с их серверов.
          </div>
        </footer>
      </body>
    </html>
  );
}
