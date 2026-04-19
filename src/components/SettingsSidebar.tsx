"use client";

import { useSettings, ArabicFont } from "@/context/SettingsContext";

export function SettingsSidebar() {
  const { settings, updateSettings, isOpen, closeSidebar } = useSettings();

  return (
    <>
      {/* Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 z-50 bg-ink-900/30 sidebar-overlay"
          onClick={closeSidebar}
        />
      )}

      {/* Sidebar panel */}
      <aside
        className={`fixed top-0 right-0 z-50 h-full w-80 max-w-[90vw] bg-parchment-50 shadow-2xl border-l border-gold-400/25 flex flex-col transition-transform duration-300 ease-in-out ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-gold-400/20 bg-gradient-to-r from-parchment-100 to-parchment-50">
          <div>
            <h2 className="font-cormorant font-semibold text-xl text-ink-900">Settings</h2>
            <p className="text-xs text-ink-400 font-lato mt-0.5">Personalise your reading experience</p>
          </div>
          <button
            onClick={closeSidebar}
            className="p-2 rounded-lg hover:bg-gold-400/15 transition-colors text-ink-600"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M18 6 6 18M6 6l12 12"/>
            </svg>
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto px-6 py-6 space-y-8">

          {/* Arabic Font Selection */}
          <section>
            <SectionLabel icon="✦" label="Arabic Font" />
            <div className="space-y-3 mt-3">
              <FontOption
                value="amiri"
                current={settings.arabicFont}
                label="Amiri"
                preview="بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ"
                fontClass="font-amiri"
                description="Classic, elegant calligraphy"
                onSelect={(v) => updateSettings({ arabicFont: v as ArabicFont })}
              />
              <FontOption
                value="noto"
                current={settings.arabicFont}
                label="Noto Naskh Arabic"
                preview="بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ"
                fontClass="font-noto"
                description="Clear, modern Naskh style"
                onSelect={(v) => updateSettings({ arabicFont: v as ArabicFont })}
              />
            </div>
          </section>

          {/* Arabic Font Size */}
          <section>
            <SectionLabel icon="أ" label="Arabic Font Size" />
            <div className="mt-3">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs text-ink-400 font-lato">Size</span>
                <span className="text-sm font-cormorant font-semibold text-gold-600">
                  {settings.arabicFontSize}px
                </span>
              </div>
              <input
                type="range"
                min={20}
                max={48}
                step={2}
                value={settings.arabicFontSize}
                onChange={(e) => updateSettings({ arabicFontSize: Number(e.target.value) })}
                className="w-full h-2 rounded-lg appearance-none cursor-pointer accent-gold-500"
              />
              <div className="flex justify-between text-xs text-ink-400 font-lato mt-1">
                <span>Small</span>
                <span>Large</span>
              </div>
              {/* Preview */}
              <div className="mt-3 p-3 bg-parchment-100 rounded-lg border border-gold-400/15 text-right">
                <span
                  className={`arabic-text ${settings.arabicFont === "noto" ? "font-noto" : "font-amiri"} text-ink-900`}
                  style={{ fontSize: settings.arabicFontSize }}
                >
                  الْحَمْدُ لِلَّهِ
                </span>
              </div>
            </div>
          </section>

          {/* Translation Font Size */}
          <section>
            <SectionLabel icon="A" label="Translation Font Size" />
            <div className="mt-3">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs text-ink-400 font-lato">Size</span>
                <span className="text-sm font-cormorant font-semibold text-gold-600">
                  {settings.translationFontSize}px
                </span>
              </div>
              <input
                type="range"
                min={12}
                max={24}
                step={1}
                value={settings.translationFontSize}
                onChange={(e) => updateSettings({ translationFontSize: Number(e.target.value) })}
                className="w-full h-2 rounded-lg appearance-none cursor-pointer accent-gold-500"
              />
              <div className="flex justify-between text-xs text-ink-400 font-lato mt-1">
                <span>Small</span>
                <span>Large</span>
              </div>
              {/* Preview */}
              <div className="mt-3 p-3 bg-parchment-100 rounded-lg border border-gold-400/15">
                <span
                  className="text-ink-700 font-lato"
                  style={{ fontSize: settings.translationFontSize }}
                >
                  In the name of Allah, the Most Gracious, the Most Merciful.
                </span>
              </div>
            </div>
          </section>

          {/* Reset */}
          <section className="pt-2 border-t border-gold-400/15">
            <button
              onClick={() =>
                updateSettings({
                  arabicFont: "amiri",
                  arabicFontSize: 28,
                  translationFontSize: 16,
                })
              }
              className="w-full py-2.5 px-4 rounded-lg border border-gold-400/30 text-sm font-lato text-ink-600 hover:bg-gold-400/10 hover:border-gold-400/50 transition-all"
            >
              Reset to Defaults
            </button>
          </section>
        </div>

        {/* Footer */}
        <div className="px-6 py-4 border-t border-gold-400/15 bg-parchment-100/50">
          <p className="text-xs text-ink-400 font-lato text-center">
            Settings are saved automatically
          </p>
        </div>
      </aside>
    </>
  );
}

function SectionLabel({ icon, label }: { icon: string; label: string }) {
  return (
    <div className="flex items-center gap-2">
      <span className="w-6 h-6 rounded-md bg-gold-400/20 flex items-center justify-center text-gold-600 text-xs font-bold">
        {icon}
      </span>
      <h3 className="font-cormorant font-semibold text-ink-800 text-base">{label}</h3>
    </div>
  );
}

function FontOption({
  value, current, label, preview, fontClass, description, onSelect,
}: {
  value: string;
  current: string;
  label: string;
  preview: string;
  fontClass: string;
  description: string;
  onSelect: (v: string) => void;
}) {
  const selected = value === current;
  return (
    <button
      onClick={() => onSelect(value)}
      className={`w-full text-left p-3.5 rounded-xl border transition-all ${
        selected
          ? "border-gold-500 bg-gold-400/10 shadow-sm"
          : "border-gold-400/20 hover:border-gold-400/40 hover:bg-parchment-100"
      }`}
    >
      <div className="flex items-center justify-between mb-2">
        <div>
          <span className="text-sm font-lato font-semibold text-ink-800">{label}</span>
          <p className="text-xs text-ink-400 font-lato">{description}</p>
        </div>
        <div
          className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all ${
            selected ? "border-gold-500 bg-gold-500" : "border-ink-300"
          }`}
        >
          {selected && (
            <svg width="10" height="10" viewBox="0 0 10 10" fill="white">
              <path d="M2 5l2.5 2.5L8 3" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
            </svg>
          )}
        </div>
      </div>
      <p
        className={`${fontClass} text-right text-ink-800 leading-relaxed`}
        style={{ fontSize: "18px" }}
        dir="rtl"
      >
        {preview}
      </p>
    </button>
  );
}
