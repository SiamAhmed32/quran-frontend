"use client";

import { Ayah } from "@/store/quranApi";
import { useSettings } from "@/context/SettingsContext";

interface AyahCardProps {
  ayah: Ayah;
  index: number;
  highlight?: string;
}

export function AyahCard({ ayah, index, highlight }: AyahCardProps) {
  const { settings } = useSettings();
  const fontClass = settings.arabicFont === "noto" ? "font-noto" : "font-amiri";

  const translationText = highlight
    ? highlightText(ayah.translation, highlight)
    : ayah.translation;

  return (
    <div
      className="ayah-card bg-white rounded-xl p-5 sm:p-6 animate-fade-in-up"
      style={{
        animationDelay: `${Math.min(index * 0.04, 0.6)}s`,
        opacity: 0,
        animationFillMode: "forwards",
      }}
    >
      {/* Verse number */}
      <div className="flex items-center gap-3 mb-5">
        <div className="verse-badge">
          {index + 1}
        </div>
        <div className="flex-1 h-px bg-gradient-to-r from-gold-400/30 to-transparent" />
        <span className="text-xs text-ink-400 font-lato">{ayah.number}</span>
      </div>

      {/* Arabic text */}
      <p
        className={`arabic-text ${fontClass} text-ink-900 mb-6`}
        style={{ fontSize: settings.arabicFontSize }}
        dir="rtl"
        lang="ar"
      >
        {ayah.arabic}
      </p>

      {/* Divider */}
      <div className="ornament-divider mb-4">
        <span className="text-gold-400 text-xs">✦</span>
      </div>

      {/* Translation */}
      <p
        className="text-ink-700 font-lato leading-relaxed"
        style={{ fontSize: settings.translationFontSize }}
        dangerouslySetInnerHTML={{ __html: translationText }}
      />
    </div>
  );
}

function highlightText(text: string, query: string): string {
  if (!query.trim()) return text;
  const escaped = query.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const regex = new RegExp(`(${escaped})`, "gi");
  return text.replace(regex, "<mark>$1</mark>");
}
