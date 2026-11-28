import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Site } from "@/components/site";
import { content, resolveLocale, localePath } from "@/lib/content";

type Props = { params: Promise<{ locale?: string[] }> };

export function generateStaticParams() {
  return [{ locale: [] }, { locale: ["de"] }, { locale: ["en"] }];
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const locale = resolveLocale((await params).locale);
  if (!locale) notFound();
  const t = content[locale];
  return {
    title: t.meta.title,
    description: t.meta.description,
    icons: { icon: "/icon.svg" },
    alternates: { canonical: localePath(locale), languages: { sr: "/", de: "/de", en: "/en", "x-default": "/" } },
    openGraph: { title: t.meta.title, description: t.meta.description, type: "website", locale: { sr: "sr_RS", de: "de_DE", en: "en_GB" }[locale], siteName: "Axiom" },
  };
}

export default async function Page({ params }: Props) {
  const locale = resolveLocale((await params).locale);
  if (!locale) notFound();
  return <Site locale={locale} />;
}
