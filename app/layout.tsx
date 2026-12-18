import type { Metadata } from "next";
import "@fontsource-variable/manrope/wght.css";
import "./globals.css";
import { Header } from "@/components/chrome";
import { Footer } from "@/components/portfolio";
import { initializeTheme } from "@/lib/theme";
import { profile } from "@/lib/portfolio";

export const metadata: Metadata = {
  metadataBase: new URL(profile.siteUrl),
  title: { default: `${profile.name} | ${profile.title}`, template: `%s | ${profile.name}` },
  description: profile.introduction,
  alternates: { canonical: "/" },
  openGraph: { type: "website", siteName: profile.name, title: `${profile.name} | ${profile.title}`, description: profile.introduction, url: "/", images: ["/opengraph-image"] },
  twitter: { card: "summary_large_image", images: ["/opengraph-image"] },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head><script dangerouslySetInnerHTML={{ __html: initializeTheme }} /></head>
      <body>
        <a href="#main" className="skip-link">Skip to content</a>
        <div className="site-frame">
          <Header name={profile.name} initials={profile.initials} />
          <main id="main" tabIndex={-1}>{children}</main>
          <Footer />
        </div>
      </body>
    </html>
  );
}
