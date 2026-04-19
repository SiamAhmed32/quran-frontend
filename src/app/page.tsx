"use client";

import { useState, useMemo } from "react";
import { useGetSurahsQuery } from "@/store/quranApi";
import { SurahCard } from "@/components/SurahCard";
import { SurahCardSkeleton } from "@/components/Skeletons";

export default function HomePage() {
  const { data, isLoading, isError } = useGetSurahsQuery();
  const [filter, setFilter] = useState("");

  const surahs = data?.data || [];

  const filtered = useMemo(() => {
    if (!filter.trim()) return surahs;
    const q = filter.toLowerCase();
    return surahs.filter(
      (s) =>
        s.nameEnglish.toLowerCase().includes(q) ||
        s.nameTransliteration.toLowerCase().includes(q) ||
        s.number.toString().includes(q)
    );
  }, [surahs, filter]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">

      {/* Hero */}
      <div className="text-center mb-10 sm:mb-14">
        <div className="inline-block mb-4">
          <p className="font-amiri text-4xl sm:text-5xl text-ink-900 leading-loose" dir="rtl">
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

      {/* Filter input */}
      <div className="max-w-md mx-auto mb-8">
        <div className="relative">
          <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-ink-400">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
            </svg>
          </span>
          <input
            type="text"
            placeholder="Filter by surah name or number…"
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="w-full pl-10 pr-10 py-3 rounded-xl border border-gold-400/25 bg-white text-ink-900 font-lato text-sm placeholder:text-ink-400 focus:outline-none focus:border-gold-500 focus:ring-2 focus:ring-gold-400/20 transition-all"
          />
          {filter && (
            <button
              onClick={() => setFilter("")}
              className="absolute right-3.5 top-1/2 -translate-y-1/2 text-ink-400 hover:text-ink-600 transition-colors"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M18 6 6 18M6 6l12 12"/>
              </svg>
            </button>
          )}
        </div>
        {filter && !isLoading && (
          <p className="text-xs text-ink-400 font-lato mt-2 text-center">
            {filtered.length} surah{filtered.length !== 1 ? "s" : ""} found
          </p>
        )}
      </div>

      {/* Error */}
      {isError && (
        <div className="max-w-md mx-auto mb-8 p-4 bg-red-50 border border-red-200 rounded-xl text-center">
          <p className="text-red-600 font-lato text-sm">
            Failed to load surahs. Please check that the backend is running.
          </p>
        </div>
      )}

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
        {isLoading
          ? Array.from({ length: 18 }).map((_, i) => <SurahCardSkeleton key={i} />)
          : filtered.map((surah, i) => (
              <SurahCard key={surah.number} surah={surah} index={i} />
            ))}
      </div>

      {/* Empty */}
      {!isLoading && filtered.length === 0 && filter && (
        <div className="text-center py-16">
          <p className="font-cormorant text-2xl text-ink-400 mb-2">No surahs found</p>
          <p className="text-ink-400 font-lato text-sm">Try a different name or number</p>
        </div>
      )}

      {/* Footer count */}
      {!isLoading && !filter && surahs.length > 0 && (
        <p className="text-center text-xs text-ink-400 font-lato mt-10">
          Showing all {surahs.length} Surahs of the Holy Quran
        </p>
      )}
    </div>
  );
}
