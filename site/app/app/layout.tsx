import type { Metadata, Viewport } from "next";
import { AktivProvider } from "@/lib/store";
import { LangProvider } from "@/lib/i18n";
import { TopBar, BottomTabs, DemoNote } from "@/components/aktiv/Chrome";
import { SmoothScroll } from "@/lib/smooth";

export const metadata: Metadata = {
  title: "Aktiv! · Call it before the headline",
  description: "A prediction market for Nigeria. Every share pays ₦100 if you're right. Design prototype, demo data.",
};

export const viewport: Viewport = { themeColor: "#0A0A09", colorScheme: "dark" };

export default function AktivLayout({ children }: { children: React.ReactNode }) {
  return (
    <LangProvider>
    <AktivProvider>
      <div className="min-h-dvh bg-night font-sans text-chalk [color-scheme:dark]">
        <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-danfo focus:px-4 focus:py-2 focus:text-ink">
          Skip to markets
        </a>
        <SmoothScroll offset={72} />
        <TopBar />
        <main id="main">{children}</main>
        <DemoNote />
        <BottomTabs />
      </div>
    </AktivProvider>
    </LangProvider>
  );
}
