import { HomeView } from "@/components/Views";
import { T } from "@/lib/i18n";
import { alternates } from "@/lib/site";

const LANG = "en";
export const metadata = {
  title: T[LANG].homeTitle,
  description: T[LANG].homeDesc,
  alternates: alternates(LANG),
  openGraph: { title: T[LANG].homeTitle, description: T[LANG].homeDesc, locale: "en_US", type: "website" },
};

export default function Page() {
  return <HomeView lang={LANG} />;
}
