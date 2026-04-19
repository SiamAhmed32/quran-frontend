import Link from "next/link";
import type { ArabicFont } from "@/context/SettingsContext";
import type { Surah } from "@/lib/quran";

interface SurahCardProps {
  surah: Surah;
  index: number;
  arabicFont: ArabicFont;
}

export function SurahCard({ surah, index, arabicFont }: SurahCardProps) {
  return (
    <Link href={`/surah/${surah.number}`}>
      <div
        className="surah-card bg-white rounded-xl p-4 sm:p-5 cursor-pointer group animate-fade-in-up"
        style={{ animationDelay: `${Math.min(index * 0.03, 0.5)}s`, opacity: 0, animationFillMode: "forwards" }}
      >
        <div className="flex items-center gap-4">
          {/* Number badge */}
          <div className="relative flex-shrink-0">
            <div className="w-11 h-11 flex items-center justify-center">
              <StarShape />
              <span className="absolute font-cormorant font-semibold text-sm text-gold-600 z-10">
                {surah.number}
              </span>
            </div>
          </div>

          {/* English info */}
          <div className="flex-1 min-w-0">
            <h3 className="font-cormorant font-semibold text-base sm:text-lg text-ink-900 group-hover:text-gold-600 transition-colors leading-tight">
              {surah.nameTransliteration}
            </h3>
            <p className="text-xs sm:text-sm text-ink-400 font-lato mt-0.5">
              {surah.nameEnglish} · {surah.versesCount} verses
            </p>
            {surah.revelationType && (
              <span className="inline-block mt-1 text-[10px] font-lato uppercase tracking-wider px-2 py-0.5 rounded-full bg-gold-400/10 text-gold-600 font-medium">
                {surah.revelationType}
              </span>
            )}
          </div>

          {/* Arabic name */}
          <div className="text-right flex-shrink-0">
            <p
              className={`${arabicFont === "noto" ? "font-noto" : "font-amiri"} text-xl sm:text-2xl text-ink-800 group-hover:text-gold-600 transition-colors leading-none`}
              dir="rtl"
            >
              {surah.nameArabic}
            </p>
          </div>
        </div>
      </div>
    </Link>
  );
}

function StarShape() {
  return (
    <svg width="44" height="44" viewBox="0 0 44 44" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path
        d="M22 2 L26 16 L40 16 L29 25 L33 39 L22 31 L11 39 L15 25 L4 16 L18 16 Z"
        fill="none"
        stroke="#c9a84c"
        strokeWidth="1.2"
        opacity="0.5"
      />
      <circle cx="22" cy="22" r="14" fill="rgba(201,168,76,0.08)" />
    </svg>
  );
}
