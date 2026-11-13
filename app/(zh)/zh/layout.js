import "../../globals.css";
import { display, body } from "@/lib/fonts";
import { ORIGIN } from "@/lib/site";

export const metadata = {
  metadataBase: new URL(ORIGIN),
  icons: { icon: "/favicon.svg" },
};
export const viewport = { themeColor: "#FFF6EC" };

export default function Layout({ children }) {
  return (
    <html lang="zh-Hans" className={`${display.variable} ${body.variable}`}>
      <body className="zh">{children}</body>
    </html>
  );
}
