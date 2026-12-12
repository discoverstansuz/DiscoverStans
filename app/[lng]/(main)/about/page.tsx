import { getT } from "next-i18next/server";
import { Compass, ShieldCheck, Heart, Users } from "lucide-react";
import Link from "next/link";
import { cn, localizedHref, localeAlternates } from "@/lib/utils";
import type { Metadata } from "next";
import { Reveal } from "@/components/shared/reveal";

interface Props {
    params: Promise<{ lng: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { lng } = await params;
    const { t } = await getT("about", { lng });

    const title = t("title");
    const description = t("story");

    return {
        title,
        description,
        alternates: localeAlternates(lng, "/about"),
        openGraph: {
            title,
            description,
            url: "/about",
            images: [{ url: "/images/about_image.png", width: 1200, height: 630, alt: title }],
        },
        twitter: {
            card: "summary_large_image",
            title,
            description,
            images: ["/images/about_image.png"],
        },
    };
}

const VALUE_ICONS = [Compass, ShieldCheck, Heart, Users];

export default async function AboutPage({ params }: Props) {
    const { lng } = await params;
    const { t } = await getT("about", { lng });

    const values = [1, 2, 3, 4].map((i) => ({
        title: t(`values.item_${i}_title`),
        text: t(`values.item_${i}_text`),
    }));

    return (
        <section className="min-h-screen bg-background pb-10">
            <div className="relative min-h-[65vh] md:min-h-[78vh] flex items-end overflow-hidden mb-20">
                <img
                    src="/images/about_image.png"
                    alt={t("title")}
                    className="absolute inset-0 h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/30 to-black/20" />

                <div className="relative z-10 w-full mx-auto max-w-7xl px-4 pb-20 md:pb-28">
                    <div className="flex items-center gap-2 text-white/80 text-sm font-bold tracking-wide uppercase mb-4">
                        <Compass className="h-4 w-4" />
                        {t("eyebrow")}
                    </div>

                    <h1 className="text-4xl md:text-6xl lg:text-7xl font-semibold text-white leading-[1.05] max-w-3xl">
                        {t("title")}
                    </h1>

                </div>
            </div>
            <div className="mx-auto max-w-4xl px-4">
                <Reveal className="text-center mb-20">
                    <p className="font-[family-name:var(--font-display)] text-2xl md:text-3xl text-primary leading-snug">
                        {t("story")}
                    </p>
                    <div className="mx-auto mt-8 h-px w-24 bg-accent" />
                </Reveal>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-20">
                    {values.map((value, i) => {
                        const Icon = VALUE_ICONS[i];
                        return (
                            <Reveal key={i} delay={(i % 2) * 120} className="rounded-3xl bg-card ring-1 ring-border/70 shadow-sm p-7 hover:shadow-lg">
                                <div className="h-14 w-14 rounded-2xl bg-accent/10 flex items-center justify-center mb-5">
                                    <Icon className="h-6 w-6 text-accent" />
                                </div>
                                <h3 className="text-lg font-semibold text-primary mb-2">{value.title}</h3>
                                <p className="text-sm text-muted-foreground leading-relaxed">{value.text}</p>
                            </Reveal>
                        );
                    })}
                </div>
                <Reveal from="scale" className="relative overflow-hidden rounded-[2rem] bg-brand-gradient text-white p-10 md:p-16 text-center shadow-2xl shadow-primary/20">
                    <div className="absolute -top-20 -left-20 h-64 w-64 rounded-full bg-accent/25 blur-3xl" />
                    <div className="absolute -bottom-24 -right-16 h-64 w-64 rounded-full bg-secondary/30 blur-3xl" />
                    <h2 className="relative text-3xl md:text-5xl font-semibold mb-4">{t("cta_title")}</h2>
                    <p className="relative text-white/75 mb-8 max-w-md mx-auto text-lg">{t("cta_subtitle")}</p>
                    <Link
                        href={localizedHref(lng, "/tours")}
                        className={cn(
                            "relative inline-flex items-center gap-2 rounded-full bg-accent text-white px-8 py-4 text-base font-semibold shadow-lg shadow-black/20 hover:bg-accent/90 hover:-translate-y-0.5 transition-all"
                        )}
                    >
                        <Compass className="h-4 w-4" />
                        {t("cta_button")}
                    </Link>
                </Reveal>
            </div>
        </section>
    );
}