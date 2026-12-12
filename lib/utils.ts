import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function localizedText(
  value: string | { uz?: string; ru?: string; en?: string } | null | undefined,
  lang: string = "uz"
): string {
  if (!value) return "";
  if (typeof value === "string") return value;
  // Backend kontenti uz/ru/en tillarida; de/ja uchun inglizcha matn ko'rsatiladi
  return value[lang as "uz" | "ru" | "en"] ?? value.en ?? value.uz ?? value.ru ?? "";
}

export function localizedList(
  value: string[] | { uz?: string[]; ru?: string[]; en?: string[] } | undefined,
  lang: string = "uz"
): string[] {
  if (!value) return [];
  if (Array.isArray(value)) return value;
  return value[lang as "uz" | "ru" | "en"] ?? value.en ?? value.uz ?? value.ru ?? [];
}

export function localizedHref(
  currentLocale: string,
  href: string,
  fallbackLng: string = "en"
): string {
  if (currentLocale === fallbackLng) return href;
  return href === "/" ? `/${currentLocale}` : `/${currentLocale}${href}`;
}

export function metaT(
  t: (key: string) => string,
  key: string,
  fallbackKey: string
): string {
  const value = t(key);
  return value && value !== key ? value : t(fallbackKey);
}
/**
 * SEO: sahifaning har bir tildagi manzili (canonical + hreflang).
 * Ingliz tili — prefiksisiz (/tours), qolganlari — /uz/tours, /ru/tours.
 */
export function localeAlternates(lng: string, path: string) {
  const href = (l: string) => (l === "en" ? path : path === "/" ? `/${l}` : `/${l}${path}`);
  return {
    canonical: href(lng),
    languages: {
      en: href("en"),
      ru: href("ru"),
      uz: href("uz"),
      de: href("de"),
      ja: href("ja"),
      "x-default": href("en"),
    },
  };
}
