import { ALL, PAGES } from "@/lib/catalog";
import { ORIGIN, alternates } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap() {
  const entries = [
    { slug: null, kind: "catalog" },
    ...PAGES.map((p) => ({ slug: p.slug, kind: "catalog" })),
    ...ALL.map((p) => ({ slug: p.slug, kind: "progression" })),
  ];
  return entries.flatMap(({ slug, kind }) =>
    ["en", "zh"].map((lang) => {
      const a = alternates(lang, slug, kind);
      return {
        url: ORIGIN + a.canonical,
        alternates: { languages: Object.fromEntries(Object.entries(a.languages).map(([k, v]) => [k, ORIGIN + v])) },
      };
    })
  );
}
