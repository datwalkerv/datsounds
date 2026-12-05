import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { PlayerProvider } from "@/context/PlayerContext";
import { Sidebar } from "@/components/Sidebar";
import { SearchBar } from "@/components/SearchBar";
import { ContextPlayer } from "@/components/ContextPlayer";
import { Providers } from "@/components/Providers";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "datsounds — Discover Free Music",
  description:
    "Discover, stream and download royalty-free music and sound effects. Search across thousands of tracks, curated lofi, trap, and more.",
  keywords: ["free music", "sound effects", "sfx", "lofi", "trap", "royalty free", "datsounds"],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}>
      <body className="h-screen overflow-hidden font-sans">
        <Providers>
        <PlayerProvider>
          <div className="flex h-screen flex-col">
            <div className="flex flex-1 min-h-0">
              <Sidebar />

              <main className="flex-1 flex flex-col min-w-0 min-h-0 overflow-hidden">
                <header className="flex h-14 items-center px-6 border-b bg-background/80 backdrop-blur shrink-0">
                  <SearchBar />
                </header>

                <div className="flex-1 overflow-y-auto">{children}</div>
              </main>
            </div>

            <ContextPlayer />
          </div>

        </PlayerProvider>
        </Providers>
      </body>
    </html>
  );
}
