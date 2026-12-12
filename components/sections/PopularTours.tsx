"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { useT } from "next-i18next/client";
import { ChevronLeft, ChevronRight, ArrowUpRight } from "lucide-react";
import { localizedHref } from "@/lib/utils";
import { TourCard } from "@/components/tours/TourCard";
import { SectionHeading } from "@/components/shared/section-heading";
import { Reveal } from "@/components/shared/reveal";
import { cn } from "@/lib/utils";
import type { Tour } from "@/types";
import { Button } from "../ui/button";

export function PopularTours({ tours }: { tours: Tour[] }) {
    const { t } = useT("home");
    const params = useParams<{ lng: string }>();
    const lng = params.lng ?? "en";
    const scrollerRef = useRef<HTMLDivElement>(null);

    const isDragging = useRef(false);
    const wasDragged = useRef(false);
    const startX = useRef(0);
    const startScrollLeft = useRef(0);
    const [isMouseDown, setIsMouseDown] = useState(false);
    // Qaysi tomonga yana aylantirish mumkinligi va qancha aylantirilgani
    const [canLeft, setCanLeft] = useState(false);
    const [canRight, setCanRight] = useState(true);
    const [progress, setProgress] = useState(0);

    const updateScrollState = useCallback(() => {
        const el = scrollerRef.current;
        if (!el) return;
        const max = el.scrollWidth - el.clientWidth;
        setCanLeft(el.scrollLeft > 4);
        setCanRight(el.scrollLeft < max - 4);
        setProgress(max > 0 ? el.scrollLeft / max : 1);
    }, []);

    useEffect(() => {
        updateScrollState();
        window.addEventListener("resize", updateScrollState);
        return () => window.removeEventListener("resize", updateScrollState);
    }, [updateScrollState, tours.length]);

    function scroll(direction: "left" | "right") {
        const el = scrollerRef.current;
        if (!el) return;
        const amount = el.clientWidth * 0.8;
        el.scrollBy({ left: direction === "left" ? -amount : amount, behavior: "smooth" });
    }

    function onMouseDown(e: React.MouseEvent) {
        const el = scrollerRef.current;
        if (!el) return;
        isDragging.current = true;
        wasDragged.current = false;
        setIsMouseDown(true);
        startX.current = e.pageX - el.offsetLeft;
        startScrollLeft.current = el.scrollLeft;
    }

    function endDrag() {
        isDragging.current = false;
        setIsMouseDown(false);
    }

    function onMouseMove(e: React.MouseEvent) {
        const el = scrollerRef.current;
        if (!el || !isDragging.current) return;
        e.preventDefault();
        const x = e.pageX - el.offsetLeft;
        const walk = x - startX.current;
        if (Math.abs(walk) > 5) wasDragged.current = true;
        el.scrollLeft = startScrollLeft.current - walk;
    }

    function onCardClick(e: React.MouseEvent) {
        if (wasDragged.current) {
            e.preventDefault();
        }
    }

    return (
        <section className="py-20 md:py-28 bg-background">
            <div className="mx-auto max-w-7xl px-4">
                <div className="flex items-end justify-between mb-10">
                    <SectionHeading eyebrow={t("popular.eyebrow")} title={t("popular.title")} />

                    <div className="hidden sm:flex items-center gap-2">
                        <Button
                            onClick={() => scroll("left")}
                            disabled={!canLeft}
                            aria-label="Chapga"
                            className="group/arrow h-12 w-12 rounded-full border border-border bg-white flex items-center justify-center text-primary hover:bg-primary hover:text-white hover:border-primary hover:scale-105 active:scale-95 transition-all duration-300 cursor-pointer disabled:opacity-40 disabled:pointer-events-none"
                        >
                            <ChevronLeft className="h-4 w-4 transition-transform duration-300 group-hover/arrow:-translate-x-0.5" />
                        </Button>
                        <Button
                            onClick={() => scroll("right")}
                            disabled={!canRight}
                            aria-label="O'ngga"
                            className="group/arrow h-12 w-12 rounded-full border border-border bg-white flex items-center justify-center text-primary hover:bg-primary hover:text-white hover:border-primary hover:scale-105 active:scale-95 transition-all duration-300 cursor-pointer disabled:opacity-40 disabled:pointer-events-none"
                        >
                            <ChevronRight className="h-4 w-4 transition-transform duration-300 group-hover/arrow:translate-x-0.5" />
                        </Button>
                    </div>
                </div>
            </div>

            {/*
              Karusel sarlavha bilan bir xil kenglikdagi konteyner ichida turadi — kartochkalar
              ekran chetiga chiqib, qirqilib qolmaydi. scroll-padding ichki bo'shliqqa teng,
              shuning uchun snap kartochkani konteyner chetiga to'g'ri tekislaydi.
              Chetlarda yumshoq so'nish (mask) faqat o'sha tomonda yana kartochka bo'lsa chiqadi.
            */}
            <div className="mx-auto max-w-7xl px-4">
                <div
                    ref={scrollerRef}
                    onScroll={updateScrollState}
                    onMouseDown={onMouseDown}
                    onMouseMove={onMouseMove}
                    onMouseUp={endDrag}
                    onMouseLeave={endDrag}
                    className={cn(
                        "tours-scroller -mx-2 flex gap-5 md:gap-6 overflow-x-auto pt-3 pb-10 px-2 scroll-px-2 snap-x snap-mandatory scroll-smooth select-none [-ms-overflow-style:none] scrollbar-none [&::-webkit-scrollbar]:hidden",
                        canLeft && "fade-left",
                        canRight && "fade-right",
                        isMouseDown ? "cursor-grabbing scroll-auto snap-none" : "cursor-grab"
                    )}
                >
                    {tours.map((tour, i) => (
                        <Reveal
                            key={tour.id}
                            from="right"
                            delay={Math.min(i, 5) * 90}
                            className="snap-start shrink-0 w-[80%] sm:w-[calc((100%-1.5rem)/2.2)] lg:w-[calc((100%-3rem)/3.2)] flex [&>a]:w-full"
                        >
                            <div
                                onClickCapture={onCardClick}
                                onDragStart={(e) => e.preventDefault()}
                                className="flex w-full [&>a]:w-full"
                            >
                                <TourCard tour={tour} viewLabel={t("popular.view")} />
                            </div>
                        </Reveal>
                    ))}

                    <Link
                        href={localizedHref(lng, "/tours")}
                        onClick={onCardClick}
                        draggable={false}
                        className="group relative overflow-hidden snap-start shrink-0 w-[80%] sm:w-[calc((100%-1.5rem)/2.2)] lg:w-[calc((100%-3rem)/3.2)] rounded-3xl bg-brand-gradient text-white flex flex-col items-center justify-center gap-4 p-8 text-center shadow-sm hover:shadow-xl hover:shadow-primary/20 hover:-translate-y-1 transition-all duration-300"
                    >
                        <span className="font-[family-name:var(--font-display)] text-2xl">{t("popular.view_all")}</span>
                        <span className="h-12 w-12 rounded-full bg-accent flex items-center justify-center group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:rotate-12 transition-transform duration-300">
                            <ArrowUpRight className="h-4 w-4" />
                        </span>
                    </Link>
                </div>
            </div>

            {/* Aylantirish ko'rsatkichi */}
            <div className="mx-auto max-w-7xl px-4">
                <div className="relative h-1 w-full max-w-xs overflow-hidden rounded-full bg-border/70">
                    <div
                        className="absolute inset-y-0 left-0 w-1/4 rounded-full bg-primary transition-transform duration-300 ease-out"
                        style={{ transform: `translateX(${progress * 300}%)` }}
                    />
                </div>
            </div>
        </section>
    );
}