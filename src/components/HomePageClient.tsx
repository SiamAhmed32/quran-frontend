"use client";

import { useMemo, useState } from "react";
import { SurahCard } from "@/components/SurahCard";
import { useSettings } from "@/context/SettingsContext";
import type { Surah } from "@/lib/quran";

interface HomePageClientProps {
  surahs: Surah[];
}

export function HomePageClient({ surahs }: HomePageClientProps) {
  const [filter, setFilter] = useState("");
  const { settings } = useSettings();

  const filtered = useMemo(() => {
    if (!filter.trim()) return surahs;

    const query = filter.toLowerCase();

    return surahs.filter(
      (surah) =>
        surah.nameEnglish.toLowerCase().includes(query) ||
        surah.nameTransliteration.toLowerCase().includes(query) ||
        surah.number.toString().includes(query)
    );
  }, [surahs, filter]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      <div className="text-center mb-10 sm:mb-14">
        <div className="inline-block mb-4">
          <p className={`${settings.arabicFont === "noto" ? "font-noto" : "font-amiri"} text-4xl sm:text-5xl text-ink-900 leading-loose`} dir="rtl">
            بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
          </p>
        </div>
        <div className="ornament-divider max-w-xs mx-auto mb-5">
          <span className="text-gold-400 text-sm">✦</span>
        </div>
        <h1 className="font-cormorant font-semibold text-3xl sm:text-4xl text-ink-900 mb-2">
          The Noble Quran
        </h1>
        <p className="text-ink-400 font-lato text-sm sm:text-base max-w-md mx-auto">
          114 Surahs · Arabic text with English translation by Abdul Haleem
        </p>
      </div>

      <div className="max-w-md mx-auto mb-8">
        <div className="relative">
          <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-ink-400">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="11" cy="11" r="8" />
              <path d="m21 21-4.35-4.35" />
            </svg>
          </span>
          <input
            type="text"
            placeholder="Filter by surah name or number..."
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="w-full pl-10 pr-10 py-3 rounded-xl border border-gold-400/25 bg-white text-ink-900 font-lato text-sm placeholder:text-ink-400 focus:outline-none focus:border-gold-500 focus:ring-2 focus:ring-gold-400/20 transition-all"
          />
          {filter && (
            <button
              onClick={() => setFilter("")}
              className="absolute right-3.5 top-1/2 -translate-y-1/2 text-ink-400 hover:text-ink-600 transition-colors cursor-pointer"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M18 6 6 18M6 6l12 12" />
              </svg>
            </button>
          )}
        </div>
        {filter && (
          <p className="text-xs text-ink-400 font-lato mt-2 text-center">
            {filtered.length} surah{filtered.length !== 1 ? "s" : ""} found
          </p>
        )}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
        {filtered.map((surah, index) => (
          <SurahCard key={surah.number} surah={surah} index={index} arabicFont={settings.arabicFont} />
        ))}
      </div>

      {filtered.length === 0 && filter && (
        <div className="text-center py-16">
          <p className="font-cormorant text-2xl text-ink-400 mb-2">No surahs found</p>
          <p className="text-ink-400 font-lato text-sm">Try a different name or number</p>
        </div>
      )}

      {!filter && surahs.length > 0 && (
        <p className="text-center text-xs text-ink-400 font-lato mt-10">
          Showing all {surahs.length} Surahs of the Holy Quran
        </p>
      )}
    </div>
  );
}
