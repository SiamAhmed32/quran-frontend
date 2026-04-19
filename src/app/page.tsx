import { HomePageClient } from "@/components/HomePageClient";
import { getAllSurahs } from "@/lib/quran";

export const dynamic = "force-static";

export default async function HomePage() {
  const surahs = await getAllSurahs();
  return <HomePageClient surahs={surahs} />;
}
