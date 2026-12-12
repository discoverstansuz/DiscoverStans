import type { Metadata } from "next";
import { Inter, Playfair_Display, Geist_Mono } from "next/font/google";
import { AuthProvider } from "@/contexts/AuthContext";
import {
  initServerI18next,
  getT,
  getResources,
  generateI18nStaticParams,
} from "next-i18next/server";
import NextTopLoader from "nextjs-toploader";
import { I18nProvider } from "next-i18next/client";
import { Toaster } from "@/components/ui/sonner";
import i18nConfig from "../../i18n.config";
import "../globals.css";

// Asosiy matn shrifti — lotin va kirill (rus tili) uchun
const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin", "latin-ext", "cyrillic"],
  display: "swap",
});

// Sarlavhalar uchun nafis serif shrift
const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin", "latin-ext", "cyrillic"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

initServerI18next(i18nConfig);

const SITE_URL = "https://discover-stans.uz";

// Google va ijtimoiy tarmoqlarda chiqadigan sarlavha/izoh — har bir til uchun alohida.
// Asosiy til ingliz (URL prefiksisiz), /uz va /ru — o'z tillarida.
const SEO: Record<
  string,
  { title: string; description: string; ogLocale: string; imageAlt: string; keywords: string[] }
> = {
  en: {
    title: "DiscoverStans — Tours in Uzbekistan & Central Asia",
    description:
      "Discover Uzbekistan and Central Asia with DiscoverStans: Samarkand, Bukhara and Khiva city tours, Silk Road journeys, Tajikistan's Seven Lakes and private guided trips with a licensed local operator.",
    ogLocale: "en_US",
    imageAlt: "DiscoverStans — Uzbekistan and Central Asia tours",
    keywords: [
      "DiscoverStans",
      "Uzbekistan tours",
      "Central Asia travel",
      "Samarkand tour",
      "Bukhara tour",
      "Khiva tour",
      "Silk Road tour Uzbekistan",
      "Seven Lakes Tajikistan tour",
      "Uzbekistan travel agency",
      "Uzbekistan guided tours",
      "private tours Uzbekistan",
    ],
  },
  ru: {
    title: "DiscoverStans — туры по Узбекистану и Центральной Азии",
    description:
      "Откройте Узбекистан и Центральную Азию с DiscoverStans: экскурсии по Самарканду, Бухаре и Хиве, путешествия по Шёлковому пути, Семь озёр Таджикистана и индивидуальные туры с лицензированным туроператором.",
    ogLocale: "ru_RU",
    imageAlt: "DiscoverStans — туры по Узбекистану и Центральной Азии",
    keywords: [
      "DiscoverStans",
      "туры в Узбекистан",
      "путешествие по Центральной Азии",
      "экскурсия Самарканд",
      "тур Бухара",
      "тур Хива",
      "Шёлковый путь тур",
      "Семь озёр Таджикистан",
      "туроператор Узбекистан",
    ],
  },
  de: {
    title: "DiscoverStans — Reisen nach Usbekistan & Zentralasien",
    description:
      "Entdecken Sie Usbekistan und Zentralasien mit DiscoverStans: Stadtführungen in Samarkand, Buchara und Chiwa, Reisen entlang der Seidenstraße, die Sieben Seen in Tadschikistan und private Touren mit einem lizenzierten lokalen Reiseveranstalter.",
    ogLocale: "de_DE",
    imageAlt: "DiscoverStans — Reisen nach Usbekistan und Zentralasien",
    keywords: [
      "DiscoverStans",
      "Usbekistan Reise",
      "Usbekistan Rundreise",
      "Zentralasien Reise",
      "Samarkand Tour",
      "Buchara Tour",
      "Chiwa Tour",
      "Seidenstraße Reise",
      "Sieben Seen Tadschikistan",
      "Reiseveranstalter Usbekistan",
    ],
  },
  ja: {
    title: "DiscoverStans — ウズベキスタン・中央アジアのツアー",
    description:
      "DiscoverStansでウズベキスタンと中央アジアを旅しよう。サマルカンド・ブハラ・ヒヴァの市内観光、シルクロードの旅、タジキスタンの七つの湖、認可を受けた現地旅行会社によるプライベートツアー。",
    ogLocale: "ja_JP",
    imageAlt: "DiscoverStans — ウズベキスタン・中央アジアのツアー",
    keywords: [
      "DiscoverStans",
      "ウズベキスタン ツアー",
      "ウズベキスタン 旅行",
      "中央アジア 旅行",
      "サマルカンド ツアー",
      "ブハラ",
      "ヒヴァ",
      "シルクロード 旅行",
      "現地旅行会社 ウズベキスタン",
    ],
  },
  uz: {
    title: "DiscoverStans — O'zbekiston va Markaziy Osiyoga sayohat",
    description:
      "DiscoverStans orqali O'zbekiston va Markaziy Osiyoning eng qiziqarli joylari, sayohat yo'nalishlari va turistik imkoniyatlarini kashf eting.",
    ogLocale: "uz_UZ",
    imageAlt: "DiscoverStans — O'zbekiston va Markaziy Osiyo sayohatlari",
    keywords: [
      "DiscoverStans",
      "O'zbekiston sayohat",
      "O'zbekiston turizm",
      "Markaziy Osiyo sayohat",
      "Samarqand tur",
      "Buxoro tur",
      "Xiva tur",
      "Ipak yo'li sayohat",
      "guruh bilan sayohat O'zbekiston",
      "individual tur O'zbekiston",
    ],
  },
};

const localeUrl = (lng: string) => (lng === "en" ? `${SITE_URL}/` : `${SITE_URL}/${lng}`);

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lng: string }>;
}): Promise<Metadata> {
  const { lng } = await params;
  const seo = SEO[lng] ?? SEO.en;
  const url = localeUrl(lng);

  return {
    metadataBase: new URL(SITE_URL),
    title: {
      default: seo.title,
      template: "%s | DiscoverStans",
    },
    description: seo.description,
    keywords: seo.keywords,

    authors: [{ name: "DiscoverStans", url: SITE_URL }],
    creator: "DiscoverStans",
    publisher: "DiscoverStans",
    category: "travel",

    alternates: {
      canonical: url,
      languages: {
        en: localeUrl("en"),
        ru: localeUrl("ru"),
        uz: localeUrl("uz"),
        de: localeUrl("de"),
        ja: localeUrl("ja"),
        "x-default": localeUrl("en"),
      },
    },

    robots: {
      index: true,
      follow: true,
      nocache: false,
      googleBot: {
        index: true,
        follow: true,
        noimageindex: false,
        "max-video-preview": -1,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },

    openGraph: {
      title: seo.title,
      description: seo.description,
      url,
      siteName: "DiscoverStans",
      locale: seo.ogLocale,
      alternateLocale: Object.values(SEO)
        .map((s) => s.ogLocale)
        .filter((l) => l !== seo.ogLocale),
      type: "website",
      images: [{ url: "/images/hero_image.png", width: 1200, height: 630, alt: seo.imageAlt }],
    },

    twitter: {
      card: "summary_large_image",
      title: seo.title,
      description: seo.description,
      images: ["/images/hero_image.png"],
    },

    icons: {
      icon: "/favicon.ico",
      shortcut: "/favicon.ico",
      apple: "/apple-touch-icon.png",
    },
  };
}

export async function generateStaticParams() {
  return generateI18nStaticParams();
}

export default async function RootLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ lng: string }>;
}) {
  const { lng } = await params;
  const { i18n } = await getT();

  if (process.env.NODE_ENV === "development") {
    await i18n.reloadResources(
      i18nConfig.supportedLngs,
      i18nConfig.ns
    );
  }

  const resources = getResources(i18n);

  return (
    <html lang={lng} className={`${inter.variable} ${playfair.variable} ${geistMono.variable}`}>
      <body className="antialiased">
        <NextTopLoader color="var(--primary)" showSpinner={false} height={3} />
        <I18nProvider
          fallbackLng={i18nConfig.fallbackLng}
          language={lng}
          resources={resources}
        >
          <AuthProvider>{children}</AuthProvider>

          <Toaster
            richColors
            position="top-center"
          />
        </I18nProvider>
      </body>
    </html>
  );
} 