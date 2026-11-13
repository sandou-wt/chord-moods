import { HomeView } from "@/components/Views";
import { T } from "@/lib/i18n";
import { socialMeta } from "@/lib/seo";

const LANG = "en";
export const metadata = socialMeta({
  title: T[LANG].homeTitle,
  description: T[LANG].homeDesc,
  lang: LANG,
});

export default function Page() {
  return <HomeView lang={LANG} />;
}
