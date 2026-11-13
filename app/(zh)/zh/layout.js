import "../../globals.css";
import { display, body } from "@/lib/fonts";
import { ORIGIN } from "@/lib/site";
import Analytics from "@/components/Analytics";

export const metadata = {
  metadataBase: new URL(ORIGIN),
  icons: { icon: "/favicon.svg" },
  verification: { google: "5WuhG3BRKtDMQ0ElPQxAu0L7ORodJW-lde-3sbyns18" },
};
export const viewport = { themeColor: "#FFF6EC" };

export default function Layout({ children }) {
  return (
    <html lang="zh-Hans" className={`${display.variable} ${body.variable}`}>
      <body className="zh">{children}<Analytics /></body>
    </html>
  );
}
