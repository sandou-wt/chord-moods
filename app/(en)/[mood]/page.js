import { notFound } from "next/navigation";
import { CatalogView } from "@/components/Views";
import { PAGES, pageBySlug } from "@/lib/catalog";
import { T } from "@/lib/i18n";
import { alternates } from "@/lib/site";

const LANG = "en";
export const dynamicParams = false;
export function generateStaticParams() {
  return PAGES.map((p) => ({ mood: p.slug }));
}

export function generateMetadata({ params }) {
  const m = pageBySlug(params.mood);
  if (!m) return {};
  const t = T[LANG];
  return {
    title: t.moodTitle(m),
    description: t.moodDesc(m),
    alternates: alternates(LANG, m.slug),
    openGraph: { title: t.moodTitle(m), description: t.moodDesc(m), locale: "en_US", type: "website" },
  };
}

export default function Page({ params }) {
  const m = pageBySlug(params.mood);
  if (!m) notFound();
  return <CatalogView lang={LANG} page={m} />;
}
