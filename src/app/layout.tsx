import type { Metadata, Viewport } from "next";
import "@fontsource/anton/400.css";
import "@fontsource/cormorant-garamond/400.css";
import "@fontsource/cormorant-garamond/500.css";
import "@fontsource/cormorant-garamond/600.css";
import "@fontsource/cormorant-garamond/400-italic.css";
import "@fontsource/great-vibes/400.css";
import "@fontsource/inter/300.css";
import "@fontsource/inter/400.css";
import "@fontsource/inter/500.css";
import "@fontsource/inter/600.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "Missamma Saree · Handwoven Silks from Hyderabad",
  description:
    "Missamma Saree, Hyderabad — Gadwal, Pochampally, Kanjivaram, Banarasi and bridal pattu sarees, handpicked from the looms of South India.",
};

export const viewport: Viewport = { themeColor: "#3a0710" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="intro-on">
      <body>{children}</body>
    </html>
  );
}
