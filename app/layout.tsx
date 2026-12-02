import type { Metadata } from "next";
import type { ReactNode } from "react";
import { focusRing } from "@/components/layout/focus-ring";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { SavedPracticesProvider } from "@/lib/saved";
import "./globals.css";

export const metadata: Metadata = {
  title: "YogaFlow",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="flex min-h-screen flex-col bg-sand-50 font-sans text-ink antialiased">
        <a
          href="#main-content"
          className={`sr-only rounded-full bg-white px-4 py-2 font-semibold text-ink shadow-lift focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 ${focusRing}`}
        >
          Skip to main content
        </a>
        <SiteHeader />
        <main id="main-content" tabIndex={-1} className="flex-1 focus:outline-none">
          <SavedPracticesProvider>{children}</SavedPracticesProvider>
        </main>
        <SiteFooter />
      </body>
    </html>
  );
}
