export interface Surah {
  number: number;
  nameArabic: string;
  nameEnglish: string;
  nameTransliteration: string;
  versesCount: number;
  revelationType: string;
}

export interface Ayah {
  number: string;
  numberInSurah: number;
  arabic: string;
  translation: string;
}

const BASE_URL = "https://cdn.jsdelivr.net/gh/fawazahmed0/quran-api@1";

function getVerseCount(verses: unknown): number {
  if (typeof verses === "number") return verses;
  if (Array.isArray(verses)) return verses.length;
  if (typeof verses === "string") {
    const parsed = Number.parseInt(verses, 10);
    return Number.isNaN(parsed) ? 0 : parsed;
  }
  return 0;
}

export async function getAllSurahs(): Promise<Surah[]> {
  const response = await fetch(`${BASE_URL}/info.json`, {
    cache: "force-cache",
  });

  if (!response.ok) {
    throw new Error("Failed to fetch surah list");
  }

  const data = await response.json();

  return data.chapters.map((chapter: {
    chapter: number;
    name: string;
    englishname: string;
    arabicname: string;
    revelation: string;
    verses: unknown;
  }) => ({
    number: chapter.chapter,
    nameTransliteration: chapter.name,
    nameEnglish: chapter.englishname,
    nameArabic: chapter.arabicname,
    revelationType: chapter.revelation,
    versesCount: getVerseCount(chapter.verses),
  }));
}

export async function getSurahById(id: number): Promise<Surah | null> {
  const surahs = await getAllSurahs();
  return surahs.find((surah) => surah.number === id) ?? null;
}

export async function getAyahsBySurahId(surahId: number): Promise<Ayah[]> {
  const [arabicResponse, englishResponse] = await Promise.all([
    fetch(`${BASE_URL}/editions/ara-quranuthmanihaf/${surahId}.json`, {
      cache: "force-cache",
    }),
    fetch(`${BASE_URL}/editions/eng-abdelhaleem/${surahId}.json`, {
      cache: "force-cache",
    }),
  ]);

  if (!arabicResponse.ok || !englishResponse.ok) {
    throw new Error("Failed to fetch ayahs");
  }

  const arabicData = await arabicResponse.json();
  const englishData = await englishResponse.json();

  return arabicData.chapter.map((ayah: { verse: string; text: string }, index: number) => ({
    number: ayah.verse,
    numberInSurah: index + 1,
    arabic: ayah.text,
    translation: englishData.chapter[index]?.text || "",
  }));
}
