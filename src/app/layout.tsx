import type { Metadata } from "next";
import { Cormorant_Garamond, Lato, Amiri, Noto_Naskh_Arabic } from "next/font/google";
import "./globals.css";
import { ReduxProvider } from "@/components/ReduxProvider";
import { SettingsProvider } from "@/context/SettingsContext";
import { Navbar } from "@/components/Navbar";
import { SettingsSidebar } from "@/components/SettingsSidebar";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-cormorant",
});

const lato = Lato({
  subsets: ["latin"],
  weight: ["300", "400", "700"],
  variable: "--font-lato",
});

const amiri = Amiri({
  subsets: ["arabic"],
  weight: ["400", "700"],
  variable: "--font-amiri",
});

const notoNaskh = Noto_Naskh_Arabic({
  subsets: ["arabic"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-noto",
});

export const metadata: Metadata = {
  title: "Al-Quran - The Noble Quran",
  description: "Read and explore the Holy Quran with Arabic text and English translation",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${cormorant.variable} ${lato.variable} ${amiri.variable} ${notoNaskh.variable}`}>
      <body className="bg-parchment-50 text-ink-900 font-lato antialiased">
        <ReduxProvider>
          <SettingsProvider>
            <Navbar />
            <SettingsSidebar />
            <main className="min-h-screen">{children}</main>
          </SettingsProvider>
        </ReduxProvider>
      </body>
    </html>
  );
}
