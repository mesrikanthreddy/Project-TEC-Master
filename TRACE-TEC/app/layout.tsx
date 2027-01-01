import type { Metadata, Viewport } from "next";
import { JetBrains_Mono, Rethink_Sans } from "next/font/google";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { ProgressSync } from "@/components/layout/ProgressSync";
import { ThemeProvider } from "@/components/layout/ThemeProvider";
import { Toaster } from "@/components/ui/sonner";
import "./globals.css";

/**
 * Applies the stored theme before first paint so a dark-mode learner never
 * sees a light flash (mirrors YTT-Global's theme-init script). Light is the
 * default; only an explicit choice made with the toggle switches to dark.
 */
const THEME_INIT_SCRIPT = `(function(){try{if(localStorage.getItem('tracetec-theme')==='dark')document.documentElement.classList.add('dark');}catch(e){}})();`;

const rethinkSans = Rethink_Sans({
  variable: "--font-rethink",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "https://trace-tec.ytt.global",
  ),
  title: {
    default: "Trace TEC — Visual Digital Forensics Course",
    template: "%s · Trace TEC",
  },
  description:
    "Trace TEC is a visual, hands-on digital forensics course from YTT Global's Project TEC. Work real acquisitions, inspect evidence artifacts, explore investigative diagrams and learn the forensic mindset end to end.",
  applicationName: "Trace TEC",
  authors: [{ name: "YTT Global", url: "https://ytt.global" }],
  creator: "YTT Global",
  publisher: "YTT Global",
  keywords: [
    "digital forensics",
    "incident response",
    "disk forensics",
    "memory forensics",
    "network forensics",
    "malware analysis",
    "Project TEC",
    "YTT Global",
  ],
  openGraph: {
    type: "website",
    siteName: "Trace TEC · Project TEC",
    title: "Trace TEC — Visual Digital Forensics Course",
    description:
      "Read the evidence. Reconstruct the story. A visual, hands-on digital forensics course from YTT Global's Project TEC.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Trace TEC — Visual Digital Forensics Course",
    description:
      "Read the evidence. Reconstruct the story. A visual, hands-on digital forensics course from YTT Global's Project TEC.",
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#F4F9FD" },
    { media: "(prefers-color-scheme: dark)", color: "#070F1D" },
  ],
  colorScheme: "light dark",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${rethinkSans.variable} ${jetbrainsMono.variable} h-full antialiased`}
      data-scroll-behavior="smooth"
      suppressHydrationWarning
    >
      <head>
        <script
          id="theme-init"
          suppressHydrationWarning
          dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }}
        />
      </head>
      <body className="flex min-h-full flex-col bg-background font-sans text-foreground">
        <ThemeProvider>
          <ProgressSync />
          <SiteHeader />
          <main className="flex-1">{children}</main>
          <SiteFooter />
          <Toaster position="top-right" richColors />
        </ThemeProvider>
      </body>
    </html>
  );
}
