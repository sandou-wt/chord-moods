import { notFound } from "next/navigation";
import { MoodView } from "@/components/Views";
import { MOODS, moodBySlug } from "@/lib/moods";
import { T } from "@/lib/i18n";
import { alternates } from "@/lib/site";

const LANG = "zh";
export const dynamicParams = false;
export function generateStaticParams() {
  return MOODS.map((m) => ({ mood: m.slug }));
}

export function generateMetadata({ params }) {
  const m = moodBySlug(params.mood);
  if (!m) return {};
  const t = T[LANG];
  return {
    title: t.moodTitle(m),
    description: t.moodDesc(m),
    alternates: alternates(LANG, m.slug),
    openGraph: { title: t.moodTitle(m), description: t.moodDesc(m), locale: "zh_CN", type: "website" },
  };
}

export default function Page({ params }) {
  const m = moodBySlug(params.mood);
  if (!m) notFound();
  return <MoodView lang={LANG} mood={m} />;
}
