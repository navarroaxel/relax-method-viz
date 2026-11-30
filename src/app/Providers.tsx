"use client";

import { SiteNav } from "@/components/SiteNav";
import { LanguageProvider } from "@/contexts/LanguageContext";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <LanguageProvider>
      <SiteNav />
      {children}
    </LanguageProvider>
  );
}
