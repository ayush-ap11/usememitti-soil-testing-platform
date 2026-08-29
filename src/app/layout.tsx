import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { cookies } from "next/headers";
import { Poppins } from "next/font/google";
import "./globals.css";
import { LanguageProvider } from "@/lib/i18n/client";
import { LANGUAGES, type LanguageCode } from "@/lib/i18n/translations";
import { FloatingTrackerPill } from "@/components/tracking/floating-tracker-pill";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-poppins",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Gramology — Know Your Soil. Grow With Confidence.",
  description:
    "Book a soil test, track your order, and get recommendations in plain language.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#22C55E",
};

async function getInitialLanguage(): Promise<LanguageCode> {
  const cookieStore = await cookies();
  const saved = cookieStore.get("useme_language")?.value;
  if (saved && LANGUAGES.some((l) => l.code === saved)) {
    return saved as LanguageCode;
  }
  return "en";
}

export default async function RootLayout({
  children,
}: {
  children: ReactNode;
}) {
  const initialLang = await getInitialLanguage();

  return (
    <html lang={initialLang} className={poppins.variable}>
      <body className="min-h-screen bg-[#FAF9F6] text-[#1F2937] antialiased">
        <LanguageProvider initialLang={initialLang}>
          {children}
          <FloatingTrackerPill />
        </LanguageProvider>
      </body>
    </html>
  );
}
