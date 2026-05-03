import type { Metadata } from "next";
import { Inter, Cormorant_Garamond, Source_Serif_4 } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { Topbar } from "@/components/topbar";
import { Footer } from "@/components/footer";

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" });
const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-display",
});
const sourceSerif = Source_Serif_4({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-serif",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://docs.boxpress.io"),
  title: {
    default: "Boxpress Docs",
    template: "%s — Boxpress Docs",
  },
  description:
    "Documentation for Boxpress, the operating system for cigar shops, brands, and lounges.",
  openGraph: {
    title: "Boxpress Docs",
    description:
      "Documentation for Boxpress, the operating system for cigar shops, brands, and lounges.",
    url: "https://docs.boxpress.io",
    siteName: "Boxpress Docs",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Boxpress Docs",
    description:
      "Documentation for Boxpress, the operating system for cigar shops, brands, and lounges.",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${cormorant.variable} ${sourceSerif.variable}`}
      suppressHydrationWarning
    >
      <body>
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false}>
          <div className="min-h-screen flex flex-col">
            <Topbar />
            <main className="flex-1">{children}</main>
            <Footer />
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
