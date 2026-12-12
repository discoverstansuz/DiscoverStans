"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";
import { useT } from "next-i18next/client";
import { MapPin, Compass, ChevronUp, ChevronDown } from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useLocalizedHref } from "@/hooks/use-localized-href";
import { HeroSearch } from "./HeroSearch";

// Har bir slayd uchun yorqin, kunduzgi rasm (Unsplash — bepul litsenziya)
const u = (id: string) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=2400&q=80`;
const HERO_SLIDES = [
    // Registon, Sherdor madrasasi — unsplash.com/photos/2S9WaJQ7DJw
    { src: u("photo-1715824633795-de94ffa48d93"), alt: "Registon maydoni, Samarqand", position: "50% 55%" },
    // Xiva, Kalta Minor va bozor ko'chasi — unsplash.com/photos/k1pZpJLPLpI
    { src: u("photo-1728281522185-0c06b2d7a598"), alt: "Ichan Qal'a, Xiva", position: "60% 45%" },
    // Tillakori madrasasi gumbazi — unsplash.com/photos/ixDq49yBKOU
    { src: u("photo-1715540335640-d9e2c7e60aaf"), alt: "Tillakori madrasasi, Samarqand", position: "65% 50%" },
    // Go'ri Amir maqbarasi — unsplash.com/photos/GPmlNv8VodM
    { src: u("photo-1542815905-7b9c2195e13a"), alt: "Go'ri Amir, Samarqand", position: "50% 40%" },
    // Shohi Zinda — unsplash.com/photos/c8HcFjaSHlo
    { src: u("photo-1696009169178-9b25161e2b63"), alt: "Shohi Zinda, Samarqand", position: "50% 40%" },
    // Tog' ko'li, Tojikiston — unsplash.com/photos/bpRpc-hdRoU
    { src: u("photo-1676107262999-796ea084ba5e"), alt: "Tog' ko'li, Tojikiston", position: "50% 60%" },
];

const SLIDE_COUNT = HERO_SLIDES.length;
const ROTATE_INTERVAL = 6500;

export function Hero() {
    const { t } = useT("home");
    const withLocale = useLocalizedHref();
    const [index, setIndex] = useState(0);
    // Oldingi slayd ham so'nib bo'lguncha zoom animatsiyasini saqlaydi (aks holda rasm "sakraydi")
    const [prevIndex, setPrevIndex] = useState<number | null>(null);
    const lastIndex = useRef(0);

    useEffect(() => {
        if (lastIndex.current !== index) {
            setPrevIndex(lastIndex.current);
            lastIndex.current = index;
        }
    }, [index]);

    const goTo = useCallback((next: number) => {
        setIndex(((next % SLIDE_COUNT) + SLIDE_COUNT) % SLIDE_COUNT);
    }, []);

    useEffect(() => {
        const id = setInterval(() => {
            setIndex((prev) => (prev + 1) % SLIDE_COUNT);
        }, ROTATE_INTERVAL);
        return () => clearInterval(id);
    }, [index]);

    return (
        <section className="relative min-h-screen flex flex-col">
            <div className="absolute inset-0 overflow-hidden bg-primary">
                {HERO_SLIDES.map((slide, i) => {
                    const isActive = i === index;
                    const isAnimating = isActive || i === prevIndex;
                    return (
                        <div
                            key={slide.src}
                            aria-hidden={!isActive}
                            className={cn(
                                "absolute inset-0 transition-opacity duration-[1600ms] ease-in-out",
                                isActive ? "opacity-100 z-1" : "opacity-0 z-0"
                            )}
                        >
                            <Image
                                src={slide.src}
                                alt={slide.alt}
                                fill
                                priority={i === 0}
                                loading={i === 0 ? undefined : "lazy"}
                                sizes="100vw"
                                style={{ objectPosition: slide.position }}
                                className={cn(
                                    "object-cover saturate-[1.15] contrast-[1.05] will-change-transform",
                                    // Faol slayd sekin yaqinlashadi (Ken Burns); key o'zgarmasa animatsiya qayta boshlanmaydi
                                    isAnimating && "animate-[hero-zoom_9s_ease-out_forwards]"
                                )}
                            />
                        </div>
                    );
                })}
                {/* Matn o'qilishi uchun yengil qoraytirish — rasm yorqin qoladi */}
                <div className="absolute inset-0 z-2 bg-linear-to-r from-black/55 via-black/15 to-transparent" />
                <div className="absolute inset-0 z-2 bg-linear-to-t from-black/60 via-transparent to-black/25" />
            </div>
            <div className="hidden md:flex flex-col items-center gap-3 absolute right-6 top-1/2 -translate-y-1/2 z-20">
                <Button
                    type="button"
                    aria-label="Oldingi slayd"
                    onClick={() => goTo(index - 1)}
                    className="h-8 w-8 rounded-full bg-white/15 backdrop-blur-sm flex items-center justify-center text-white hover:bg-white/25 transition-colors"
                >
                    <ChevronUp className="h-4 w-4" />
                </Button>

                <div className="flex flex-col items-center gap-1.5 py-2">
                    {Array.from({ length: SLIDE_COUNT }).map((_, i) => (
                        <Button
                            key={i}
                            type="button"
                            variant="ghost"
                            aria-label={`${i + 1}-slayd`}
                            onClick={() => goTo(i)}
                            className="p-1 hover:bg-transparent"
                        >
                            <span
                                className={cn(
                                    "relative block w-1 overflow-hidden rounded-full transition-all duration-500",
                                    i === index ? "h-10 bg-white/25" : "h-1.5 bg-white/40"
                                )}
                            >
                                {i === index && (
                                    // Keyingi slaydgacha qolgan vaqt indikatori
                                    <span
                                        key={index}
                                        className="absolute inset-x-0 top-0 h-full origin-top bg-accent animate-[hero-progress_linear_forwards]"
                                        style={{ animationDuration: `${ROTATE_INTERVAL}ms` }}
                                    />
                                )}
                            </span>
                        </Button>
                    ))}
                </div>
                <Button
                    type="button"
                    aria-label="Keyingi slayd"
                    onClick={() => goTo(index + 1)}
                    className="h-8 w-8 rounded-full bg-white/15 backdrop-blur-sm flex items-center justify-center text-white hover:bg-white/25 transition-colors"
                >
                    <ChevronDown className="h-4 w-4" />
                </Button>
            </div>
            <div className="relative z-10 flex-1 flex items-center pt-28">
                <div className="mx-auto max-w-7xl px-4 w-full">
                    <div className="flex items-center gap-2 text-white text-base font-medium tracking-wide uppercase mb-4">
                        <MapPin className="h-4 w-4" />
                        {t("hero.eyebrow")}
                    </div>

                    <div key={index} className="animate-in fade-in slide-in-from-bottom-6 duration-1000 ease-out">
                        <h1 className="text-4xl md:text-6xl lg:text-7xl font-semibold text-white leading-[1.05] max-w-3xl drop-shadow-[0_2px_24px_rgb(0_0_0/0.35)] min-h-20 md:min-h-32.5 lg:min-h-38.75 line-clamp-2">
                            {t(`hero.slide_${index + 1}_title`)}
                        </h1>
                        <p className="mt-6 text-base md:text-xl text-white/90 max-w-xl leading-relaxed min-h-13 md:min-h-15 line-clamp-2 animate-in fade-in slide-in-from-bottom-4 duration-1000 delay-200 fill-mode-both drop-shadow">
                            {t(`hero.slide_${index + 1}_subtitle`)}
                        </p>
                    </div>

                    <div className="mt-10 flex flex-wrap items-center gap-4">
                        <Link
                            href={withLocale("/tours")}
                            className={cn(
                                buttonVariants({ size: "lg" }),
                                "rounded-full font-semibold bg-accent text-white text-base gap-2 px-8 h-13 shadow-lg shadow-accent/30 hover:bg-accent/90 hover:-translate-y-0.5 border border-accent transition-all duration-300"
                            )}
                        >
                            <Compass className="h-5 w-5" />
                            {t("hero.cta_primary")}
                        </Link>
                        <Link
                            href={withLocale("/about")}
                            className={cn(
                                buttonVariants({ variant: "outline", size: "lg" }),
                                "rounded-full font-semibold border-white/50 bg-white/10 backdrop-blur-md text-white text-base px-8 h-13 hover:bg-white hover:text-primary hover:border-white transition-all duration-300"
                            )}
                        >
                            {t("hero.cta_secondary")}
                        </Link>
                    </div>
                </div>
            </div>
            <HeroSearch />
        </section>
    );
}