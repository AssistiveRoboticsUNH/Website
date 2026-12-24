import type { Metadata, Viewport } from "next";
import {
  Bricolage_Grotesque,
  IBM_Plex_Mono,
  Public_Sans,
} from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { LenisProvider } from "@/components/motion/lenis-provider";
import { ImageGuard } from "@/components/shared/image-guard";
import { JsonLd } from "@/components/shared/json-ld";
import { SITE } from "@/data/site";
import { HOME_TITLE, OG_IMAGE, OPEN_GRAPH_BASE, TITLE_SUFFIX } from "@/lib/seo";
import { graph, organizationNode, webSiteNode } from "@/lib/structured-data";

const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-bricolage",
  display: "swap",
});

const publicSans = Public_Sans({
  subsets: ["latin"],
  variable: "--font-public-sans",
  display: "swap",
});

const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["500"],
  variable: "--font-plex-mono",
  display: "swap",
  // Mono is only used for small labels; it need not block the first paint.
  preload: false,
});

export const viewport: Viewport = {
  themeColor: "#0a2240",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: HOME_TITLE,
    template: `%s${TITLE_SUFFIX}`,
  },
  description: SITE.description,
  applicationName: `${SITE.shortName} Lab`,
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
  openGraph: { ...OPEN_GRAPH_BASE },
  twitter: { card: "summary_large_image", images: [OG_IMAGE.url] },
  formatDetection: { telephone: false, address: false, email: false },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      // The inline script below adds `js` before hydration; without this React
      // reports a className mismatch on <html>.
      suppressHydrationWarning
      // Tells Next to turn off the CSS smooth scrolling during route changes.
      data-scroll-behavior="smooth"
      className={`${bricolage.variable} ${publicSans.variable} ${plexMono.variable}`}
    >
      <head>
        {/* Lets the scroll reveal hide content only when JS will run. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `document.documentElement.classList.add("js")`,
          }}
        />
      </head>
      <body className="flex min-h-dvh flex-col">
        <a
          href="#main"
          className="sr-only z-[60] rounded-md bg-ink-900 px-4 py-2 text-sm font-medium text-white focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
        >
          Skip to content
        </a>
        <JsonLd data={graph(organizationNode(), webSiteNode())} />
        <LenisProvider />
        <ImageGuard />
        <Header />
        <main id="main" tabIndex={-1} className="flex-1 outline-none">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
