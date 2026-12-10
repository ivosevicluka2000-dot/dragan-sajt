import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Site } from "@/components/site";
import { content, localeLanguages, localePath, locales, resolveLocale } from "@/lib/content";

type Props = { params: Promise<{ locale?: string[] }> };

export function generateStaticParams() {
  return locales.map((locale) => ({ locale: locale === "sr" ? [] : [locale] }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const locale = resolveLocale((await params).locale);
  if (!locale) notFound();
  const t = content[locale];
  const socialImage = {
    url: "/brand/djc-projects-logo.png",
    width: 2965,
    height: 976,
    alt: "DJC Projects — Integrated Building Systems",
  };
  return {
    metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://djc-projects.com"),
    title: t.meta.title,
    description: t.meta.description,
    icons: { icon: "/icon.svg" },
    alternates: {
      canonical: localePath(locale),
      languages: {
        ...Object.fromEntries(locales.map((language) => [localeLanguages[language], localePath(language)])),
        "x-default": "/",
      },
    },
    openGraph: {
      title: t.meta.title,
      description: t.meta.description,
      type: "website",
      url: localePath(locale),
      locale: { sr: "sr_RS", "sr-cyrl": "sr_RS", de: "de_DE", en: "en_GB" }[locale],
      siteName: "DJC Projects",
      images: [socialImage],
    },
    twitter: {
      card: "summary_large_image",
      title: t.meta.title,
      description: t.meta.description,
      images: [socialImage],
    },
  };
}

export default async function Page({ params }: Props) {
  const locale = resolveLocale((await params).locale);
  if (!locale) notFound();
  return <Site locale={locale} />;
}
