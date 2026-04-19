"use client";

import { useState, useCallback, useEffect } from "react";
import Link from "next/link";
import { useSearchAyahsQuery, SearchResult } from "@/store/quranApi";
import { useSettings } from "@/context/SettingsContext";

export default function SearchPage() {
  const [inputValue, setInputValue] = useState("");
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);
  const { settings } = useSettings();

  useEffect(() => {
    if (inputValue.trim().length === 0 && query) {
      setQuery("");
      setPage(1);
    }
  }, [inputValue, query]);

  const { data, isLoading, isFetching, isError } = useSearchAyahsQuery(
    { q: query, page, limit: 20 },
    { skip: query.length < 2 }
  );

  const handleSearch = useCallback(() => {
    const trimmed = inputValue.trim();

    if (trimmed.length === 0) {
      setQuery("");
      setPage(1);
      return;
    }

    if (trimmed.length < 2) return;

    setQuery(trimmed);
    setPage(1);
  }, [inputValue]);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") handleSearch();
  };

  const handlePageChange = (newPage: number) => {
    setPage(newPage);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const loading = isLoading || isFetching;

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      <div className="mb-8">
        <h1 className="font-cormorant font-semibold text-3xl sm:text-4xl text-ink-900 mb-2">
          Search the Quran
        </h1>
        <p className="text-ink-400 font-lato text-sm">
          Search across all ayahs by English translation
        </p>
      </div>

      <div className="flex gap-3 mb-8">
        <div className="relative flex-1">
          <span className="absolute left-4 top-1/2 -translate-y-1/2 text-ink-400">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="11" cy="11" r="8" />
              <path d="m21 21-4.35-4.35" />
            </svg>
          </span>
          <input
            type="text"
            placeholder="Search by English translation... e.g. mercy, paradise"
            value={inputValue}
            onChange={(e) => {
              const nextValue = e.target.value;
              setInputValue(nextValue);

              if (nextValue.trim().length === 0) {
                setQuery("");
                setPage(1);
              }
            }}
            onKeyDown={handleKeyDown}
            className="w-full pl-11 pr-10 py-3.5 rounded-xl border border-gold-400/25 bg-white text-ink-900 font-lato text-sm placeholder:text-ink-400 focus:outline-none focus:border-gold-500 focus:ring-2 focus:ring-gold-400/20 transition-all"
          />
          {inputValue && (
            <button
              onClick={() => {
                setInputValue("");
                setQuery("");
                setPage(1);
              }}
              className="absolute right-3.5 top-1/2 -translate-y-1/2 text-ink-400 hover:text-ink-600 transition-colors cursor-pointer"
              aria-label="Clear search"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M18 6 6 18M6 6l12 12" />
              </svg>
            </button>
          )}
        </div>
        <button
          onClick={handleSearch}
          disabled={inputValue.trim().length === 1}
          className="px-6 py-3.5 rounded-xl bg-gradient-to-br from-gold-400 to-gold-600 text-white font-lato font-semibold text-sm hover:from-gold-500 hover:to-gold-600 disabled:opacity-40 disabled:cursor-not-allowed transition-all shadow-md hover:shadow-lg cursor-pointer"
        >
          Search
        </button>
      </div>

      {!query && (
        <div className="mb-10">
          <p className="text-xs text-ink-400 font-lato uppercase tracking-wider mb-3">Try searching for</p>
          <div className="flex flex-wrap gap-2">
            {["mercy", "paradise", "guidance", "prayer", "patience", "grateful", "forgiveness", "light"].map((suggestion) => (
              <button
                key={suggestion}
                onClick={() => {
                  setInputValue(suggestion);
                  setQuery(suggestion);
                  setPage(1);
                }}
                className="px-3 py-1.5 rounded-full border border-gold-400/25 bg-white text-sm font-lato text-ink-600 hover:border-gold-400/50 hover:bg-gold-400/5 hover:text-gold-600 transition-all cursor-pointer"
              >
                {suggestion}
              </button>
            ))}
          </div>
        </div>
      )}

      {data && query && (
        <div className="flex items-center justify-between mb-5">
          <p className="text-sm font-lato text-ink-600">
            <span className="font-semibold text-gold-600">{data.total}</span> ayah{data.total !== 1 ? "s" : ""} found for{" "}
            <span className="font-semibold">"{data.query}"</span>
          </p>
          {data.total > 0 && (
            <p className="text-xs text-ink-400 font-lato">
              Page {data.page} of {data.totalPages}
            </p>
          )}
        </div>
      )}

      {loading && (
        <div className="space-y-3">
          {Array.from({ length: 5 }).map((_, i) => (
            <div key={i} className="bg-white rounded-xl p-5 border border-gold-400/10">
              <div className="flex gap-3 mb-3">
                <div className="skeleton h-4 w-24 rounded" />
                <div className="skeleton h-4 w-16 rounded" />
              </div>
              <div className="skeleton h-4 w-full rounded mb-2" />
              <div className="skeleton h-4 w-4/5 rounded" />
            </div>
          ))}
        </div>
      )}

      {((data && !data.success) || (isError && query)) && (
        <div className="p-4 bg-red-50 border border-red-200 rounded-xl text-center">
          <p className="text-red-600 font-lato text-sm">Search failed. Please try again.</p>
        </div>
      )}

      {!loading && data?.data && data.data.length > 0 && (
        <div className="space-y-3">
          {data.data.map((result, i) => (
            <SearchResultCard
              key={`${result.surahNumber}-${result.verseNumber}-${i}`}
              result={result}
              query={query}
              translationFontSize={settings.translationFontSize}
            />
          ))}
        </div>
      )}

      {!loading && query && data?.total === 0 && (
        <div className="text-center py-16">
          <p className="font-cormorant text-2xl text-ink-400 mb-2">No results found</p>
          <p className="text-ink-400 font-lato text-sm">Try a different word or phrase</p>
        </div>
      )}

      {data && data.totalPages > 1 && (
        <div className="flex items-center justify-center gap-2 mt-10">
          <PageButton
            label="← Prev"
            disabled={page <= 1}
            onClick={() => handlePageChange(page - 1)}
          />
          {Array.from({ length: Math.min(data.totalPages, 7) }).map((_, i) => {
            const p = i + 1;
            return (
              <button
                key={p}
                onClick={() => handlePageChange(p)}
                className={`w-9 h-9 rounded-lg text-sm font-lato font-medium transition-all cursor-pointer ${
                  p === page
                    ? "bg-gold-500 text-white shadow-md"
                    : "bg-white border border-gold-400/20 text-ink-600 hover:border-gold-400/50 hover:bg-gold-400/5"
                }`}
              >
                {p}
              </button>
            );
          })}
          <PageButton
            label="Next →"
            disabled={page >= data.totalPages}
            onClick={() => handlePageChange(page + 1)}
          />
        </div>
      )}
    </div>
  );
}

function SearchResultCard({
  result, query, translationFontSize,
}: {
  result: SearchResult;
  query: string;
  translationFontSize: number;
}) {
  const highlighted = highlightText(result.translation, query);
  const verseLabel =
    typeof result.verseNumber === "string"
      ? result.verseNumber.split(":")[1] || result.verseNumber
      : String(result.verseNumber);

  return (
    <Link href={`/surah/${result.surahNumber}`}>
      <div className="bg-white rounded-xl p-4 sm:p-5 border border-gold-400/15 hover:border-gold-400/45 hover:shadow-md transition-all cursor-pointer group">
        <div className="flex items-center gap-2 flex-wrap mb-3">
          <span className="text-xs font-lato font-semibold text-gold-600 bg-gold-400/10 px-2.5 py-1 rounded-full">
            Surah {result.surahNumber}
          </span>
          <span className="text-xs font-lato text-ink-500 bg-parchment-100 px-2.5 py-1 rounded-full">
            {result.surahNameEnglish}
          </span>
          <span className="text-xs font-lato text-ink-400">
            Verse {verseLabel}
          </span>
          {result.surahNameArabic && (
            <span className="font-amiri text-base text-ink-600 ml-auto" dir="rtl">
              {result.surahNameArabic}
            </span>
          )}
        </div>

        <p
          className="text-ink-700 font-lato leading-relaxed group-hover:text-ink-900 transition-colors"
          style={{ fontSize: translationFontSize }}
          dangerouslySetInnerHTML={{ __html: highlighted }}
        />

        <p className="text-xs text-gold-500 font-lato mt-2 group-hover:text-gold-600 transition-colors">
          Read full surah →
        </p>
      </div>
    </Link>
  );
}

function PageButton({ label, disabled, onClick }: { label: string; disabled: boolean; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className="px-4 py-2 rounded-lg border border-gold-400/20 bg-white text-sm font-lato text-ink-600 hover:border-gold-400/50 hover:bg-gold-400/5 disabled:opacity-40 disabled:cursor-not-allowed transition-all cursor-pointer"
    >
      {label}
    </button>
  );
}

function highlightText(text: string, query: string): string {
  if (!query.trim()) return text;
  const escaped = query.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const regex = new RegExp(`(${escaped})`, "gi");
  return text.replace(regex, "<mark>$1</mark>");
}
