import { notFound } from "next/navigation";
import { CatalogView } from "@/components/Views";
import { PAGES, pageBySlug } from "@/lib/catalog";
import { T } from "@/lib/i18n";
import { socialMeta } from "@/lib/seo";

const LANG = "zh";
export const dynamicParams = false;
export function generateStaticParams() {
  return PAGES.map((p) => ({ mood: p.slug }));
}

export function generateMetadata({ params }) {
  const m = pageBySlug(params.mood);
  if (!m) return {};
  const t = T[LANG];
  return socialMeta({
    title: t.moodTitle(m),
    description: t.moodDesc(m),
    lang: LANG,
    slug: m.slug,
    imageId: m.kind === "style" ? m.stem : m.id,
  });
}

export default function Page({ params }) {
  const m = pageBySlug(params.mood);
  if (!m) notFound();
  return <CatalogView lang={LANG} page={m} />;
}
