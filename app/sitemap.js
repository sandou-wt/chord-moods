import { MOODS } from "@/lib/moods";
import { ORIGIN, alternates } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap() {
  const pages = [null, ...MOODS.map((m) => m.slug)];
  return pages.flatMap((slug) =>
    ["en", "zh"].map((lang) => {
      const a = alternates(lang, slug);
      return {
        url: ORIGIN + a.canonical,
        alternates: { languages: Object.fromEntries(Object.entries(a.languages).map(([k, v]) => [k, ORIGIN + v])) },
      };
    })
  );
}
