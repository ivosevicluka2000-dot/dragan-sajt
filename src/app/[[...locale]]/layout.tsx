import type { ReactNode } from "react";
import { notFound } from "next/navigation";
import { localeLanguages, resolveLocale } from "@/lib/content";
import "../globals.css";

export default async function RootLayout({ children, params }: {
  children: ReactNode;
  params: Promise<{ locale?: string[] }>;
}) {
  const locale = resolveLocale((await params).locale);
  if (!locale) notFound();
  return <html lang={localeLanguages[locale]}><body>{children}</body></html>;
}
