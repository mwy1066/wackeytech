import type { Metadata } from "next";
import "./globals.css";
import "./finish.css";
import "./brand.css";
import { siteUrl } from "../lib/site-url";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: "WackeyTech — Big ideas. Exceptionally built.", template: "%s | WackeyTech" },
  description: "Web development, full-stack applications, SEO and social media marketing. WackeyTech helps businesses build a clearer, more useful digital presence.",
  openGraph: { type: "website", siteName: "WackeyTech", title: "WackeyTech — Big ideas. Exceptionally built.", description: "Thoughtful websites. Useful systems. A stronger digital presence.", images: [{ url: "/og.png?v=4", width: 1200, height: 630, alt: "WackeyTech — Big ideas. Exceptionally built." }] },
  twitter: { card: "summary_large_image", images: ["/og.png?v=4"] },
  icons: {
    icon: [
      { url: "/favicon.svg?v=4", type: "image/svg+xml" },
      { url: "/brand/favicon-32x32.png", type: "image/png", sizes: "32x32" },
    ],
    shortcut: "/favicon.svg?v=4",
    apple: "/brand/apple-touch-icon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
