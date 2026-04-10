import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";
import Header from "@/components/shared/Header";
import Footer from "@/components/shared/Footer";
import { LangProvider } from "@/hooks/useLang";

const geist = Geist({ subsets: ["latin"], variable: "--font-geist" });

export const metadata: Metadata = {
  title: { default: "VaxEPI — Citizen Portal", template: "%s | VaxEPI" },
  description: "AI-powered vaccination management platform for citizens of Bangladesh.",
  openGraph: {
    siteName: "VaxEPI Citizen Portal",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${geist.variable} h-full`}>
      <body className="min-h-full flex flex-col bg-white text-gray-900 antialiased dark:bg-gray-950 dark:text-gray-100">
        <LangProvider>
          <Header />
          <main id="main-content" className="flex-1">
            {children}
          </main>
          <Footer />
        </LangProvider>
      </body>
    </html>
  );
}
