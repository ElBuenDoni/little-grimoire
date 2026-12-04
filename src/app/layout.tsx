import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Little Grimoire",
    template: "%s | Little Grimoire",
  },
  description:
    "Browse Dungeons & Dragons 5th Edition spells and learn their effects, ranges and durations.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en">
      <body className="flex min-h-screen flex-col bg-black font-serif text-neutral-100 antialiased">
        <header className="border-b border-blood">
          <div className="mx-auto w-full max-w-3xl px-6 py-4 text-sm font-semibold tracking-widest text-gold uppercase">
            Little Grimoire
          </div>
        </header>
        <main className="mx-auto w-full max-w-3xl flex-1 px-6 py-16">
          {children}
        </main>
        <footer className="border-t border-blood">
          <div className="mx-auto w-full max-w-3xl px-6 py-4 text-sm text-neutral-400">
            Released under the MIT License.
          </div>
        </footer>
      </body>
    </html>
  );
}
