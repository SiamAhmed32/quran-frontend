import { notFound } from "next/navigation";
import { SurahPageClient } from "@/components/SurahPageClient";
import { getAllSurahs, getAyahsBySurahId, getSurahById } from "@/lib/quran";

export const dynamic = "force-static";
export const dynamicParams = false;

export async function generateStaticParams() {
  const surahs = await getAllSurahs();
  return surahs.map((surah) => ({ id: surah.number.toString() }));
}

export default async function SurahPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const surahId = Number(id);

  if (!Number.isInteger(surahId) || surahId < 1 || surahId > 114) {
    notFound();
  }

  const [surah, ayahs] = await Promise.all([
    getSurahById(surahId),
    getAyahsBySurahId(surahId),
  ]);

  if (!surah) {
    notFound();
  }

  return <SurahPageClient surah={surah} ayahs={ayahs} />;
}
