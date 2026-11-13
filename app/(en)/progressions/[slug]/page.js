import { notFound } from "next/navigation";
import { ProgressionView } from "@/components/Views";
import { ALL, itemBySlug, moodById } from "@/lib/catalog";
import { T } from "@/lib/i18n";
import { numeralLine, socialMeta } from "@/lib/seo";

const LANG = "en";
export const dynamicParams = false;
export function generateStaticParams() {
  return ALL.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }) {
  const item = itemBySlug(params.slug);
  if (!item) return {};
  const mood = moodById(item.mood);
  const name = item.en;
  const nums = numeralLine(item.chords);
  return socialMeta({
    title: T[LANG].progTitle(name, nums),
    description: T[LANG].progDesc(name, nums, mood.en.kw),
    lang: LANG,
    slug: item.slug,
    kind: "progression",
    imageId: mood.id,
  });
}

export default function Page({ params }) {
  const item = itemBySlug(params.slug);
  if (!item) notFound();
  return <ProgressionView lang={LANG} item={item} />;
}
