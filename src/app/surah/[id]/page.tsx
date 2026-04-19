"use client";

import { useParams } from "next/navigation";
import Link from "next/link";
import { useGetAyahsQuery, useGetSurahQuery } from "@/store/quranApi";
import { AyahCard } from "@/components/AyahCard";
import { AyahCardSkeleton } from "@/components/Skeletons";
import { useSettings } from "@/context/SettingsContext";

export default function SurahPage() {
  const params = useParams();
  const surahId = Number(params.id);
  const { settings } = useSettings();

  const { data: surahData, isLoading: surahLoading } = useGetSurahQuery(surahId);
  const { data: ayahsData, isLoading: ayahsLoading, isError } = useGetAyahsQuery(surahId);

  const surah = surahData?.data;
  const ayahs = ayahsData?.data || [];
  const isLoading = surahLoading || ayahsLoading;

  const prevId = surahId > 1 ? surahId - 1 : null;
  const nextId = surahId < 114 ? surahId + 1 : null;

  return (
    <div
      className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12"
      data-arabic-font={settings.arabicFont}
    >
      {/* Back button */}
      <div className="mb-6">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm font-lato text-ink-500 hover:text-gold-600 transition-colors group"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="group-hover:-translate-x-1 transition-transform">
            <path d="m15 18-6-6 6-6"/>
          </svg>
          All Surahs
        </Link>
      </div>

      {/* Surah Header */}
      <div className="text-center mb-10 bg-white rounded-2xl p-8 sm:p-10 border border-gold-400/20 shadow-sm">
        {isLoading ? (
          <div className="space-y-3">
            <div className="skeleton h-8 w-48 mx-auto rounded" />
            <div className="skeleton h-5 w-32 mx-auto rounded" />
          </div>
        ) : surah ? (
          <>
            <p
              className={`${settings.arabicFont === "noto" ? "font-noto" : "font-amiri"} text-4xl sm:text-5xl text-ink-900 mb-3 leading-loose`}
              dir="rtl"
            >
              {surah.nameArabic}
            </p>
            <h1 className="font-cormorant font-semibold text-2xl sm:text-3xl text-ink-800 mb-1">
              {surah.nameTransliteration}
            </h1>
            <p className="text-ink-500 font-lato text-sm mb-4">{surah.nameEnglish}</p>

            <div className="flex items-center justify-center gap-4 flex-wrap">
              <Chip label={`Surah ${surah.number}`} />
              <Chip label={`${surah.versesCount} Verses`} />
              {surah.revelationType && <Chip label={surah.revelationType} />}
            </div>

            {/* Bismillah — show for all surahs except At-Tawbah (9) */}
            {surahId !== 9 && (
              <div className="mt-6 pt-6 border-t border-gold-400/15">
                <p
                  className={`${settings.arabicFont === "noto" ? "font-noto" : "font-amiri"} text-ink-700`}
                  style={{ fontSize: settings.arabicFontSize - 4 }}
                  dir="rtl"
                >
                  بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
                </p>
              </div>
            )}
          </>
        ) : null}
      </div>

      {/* Error */}
      {isError && (
        <div className="mb-8 p-4 bg-red-50 border border-red-200 rounded-xl text-center">
          <p className="text-red-600 font-lato text-sm">Failed to load ayahs. Please try again.</p>
        </div>
      )}

      {/* Ayahs */}
      <div className="space-y-4" data-arabic-font={settings.arabicFont}>
        {isLoading
          ? Array.from({ length: 7 }).map((_, i) => <AyahCardSkeleton key={i} />)
          : ayahs.map((ayah, i) => (
              <AyahCard key={ayah.number} ayah={ayah} index={i} />
            ))}
      </div>

      {/* Prev / Next navigation */}
      {!isLoading && (
        <div className="flex items-center justify-between mt-12 pt-8 border-t border-gold-400/15">
          {prevId ? (
            <Link
              href={`/surah/${prevId}`}
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-gold-400/25 bg-white hover:border-gold-400/50 hover:bg-gold-400/5 transition-all group"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="group-hover:-translate-x-1 transition-transform">
                <path d="m15 18-6-6 6-6"/>
              </svg>
              <span className="font-lato text-sm text-ink-700">Surah {prevId}</span>
            </Link>
          ) : (
            <div />
          )}

          <Link
            href="/"
            className="text-xs font-lato text-ink-400 hover:text-gold-600 transition-colors"
          >
            {surah?.number} / 114
          </Link>

          {nextId ? (
            <Link
              href={`/surah/${nextId}`}
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-gold-400/25 bg-white hover:border-gold-400/50 hover:bg-gold-400/5 transition-all group"
            >
              <span className="font-lato text-sm text-ink-700">Surah {nextId}</span>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="group-hover:translate-x-1 transition-transform">
                <path d="m9 18 6-6-6-6"/>
              </svg>
            </Link>
          ) : (
            <div />
          )}
        </div>
      )}
    </div>
  );
}

function Chip({ label }: { label: string }) {
  return (
    <span className="text-xs font-lato uppercase tracking-wider px-3 py-1 rounded-full bg-gold-400/10 text-gold-600 border border-gold-400/20 font-medium">
      {label}
    </span>
  );
}
