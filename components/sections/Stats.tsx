"use client";

import { useEffect, useRef, useState } from "react";
import { useT } from "next-i18next/client";
import type { SiteStats } from "@/types";
import { Reveal } from "@/components/shared/reveal";

interface Review {
    rating: number;
}

interface StatsProps {
    totalTours: number;
    reviews?: Review[];
    siteStats?: SiteStats | null;
}

function useCountUp(target: number, start: boolean, duration = 1500) {
    const [value, setValue] = useState(0);

    useEffect(() => {
        if (!start) return;
        let raf: number;
        const startTime = performance.now();

        function tick(now: number) {
            const progress = Math.min((now - startTime) / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            setValue(Math.round(target * eased));
            if (progress < 1) raf = requestAnimationFrame(tick);
        }
        raf = requestAnimationFrame(tick);
        return () => cancelAnimationFrame(raf);
    }, [start, target, duration]);

    return value;
}

function StatItem({
    value,
    suffix,
    label,
    start,
}: {
    value: number;
    suffix: string;
    label: string;
    start: boolean;
}) {
    const count = useCountUp(value, start);

    return (
        <div className="relative flex flex-col items-center text-center px-4 py-2">
            <span className="font-[family-name:var(--font-display)] text-5xl md:text-6xl text-white tabular-nums">
                {count.toLocaleString()}
                <span className="text-accent">{suffix}</span>
            </span>
            <span className="mt-3 text-xs md:text-sm uppercase tracking-[0.18em] text-white/60">{label}</span>
        </div>
    );
}

export function Stats({ totalTours, reviews = [], siteStats }: StatsProps) {
    const { t } = useT("home");
    const ref = useRef<HTMLDivElement>(null);
    const [started, setStarted] = useState(false);

    useEffect(() => {
        const el = ref.current;
        if (!el) return;
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setStarted(true);
                    observer.disconnect();
                }
            },
            { threshold: 0.4 }
        );
        observer.observe(el);
        return () => observer.disconnect();
    }, []);

    const fallbackSatisfaction =
        reviews.length > 0
            ? Math.round((reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length / 5) * 100)
            : 95;

    // Admin panelda 0–5 oralig'ida (reyting sifatida) kiritilgan bo'lsa, foizga aylantiramiz: 4.8 → 96%
    const rawSatisfaction = siteStats?.satisfaction_percent ?? fallbackSatisfaction;
    const satisfaction =
        rawSatisfaction > 0 && rawSatisfaction <= 5 ? Math.round(rawSatisfaction * 20) : rawSatisfaction;

    const stats = [
        { key: "years", value: siteStats?.years_experience ?? 12, suffix: "" },
        { key: "satisfaction", value: satisfaction, suffix: "%" },
        { key: "adventures", value: siteStats?.completed_trips ?? totalTours, suffix: "+" },
        { key: "travelers", value: siteStats?.happy_travelers ?? 9431, suffix: "+" },
    ];

    return (
        <section ref={ref} className="px-4">
            <Reveal from="scale" className="relative mx-auto max-w-7xl overflow-hidden rounded-[2rem] bg-brand-gradient px-6 py-14 md:py-20 shadow-2xl shadow-primary/20">
                {/* Nozik naqsh fon */}
                <div
                    aria-hidden
                    className="absolute inset-0 opacity-[0.07]"
                    style={{
                        backgroundImage:
                            "radial-gradient(circle at 1px 1px, white 1px, transparent 0)",
                        backgroundSize: "22px 22px",
                    }}
                />
                <div className="absolute -top-24 -right-24 h-72 w-72 rounded-full bg-accent/20 blur-3xl" />
                <div className="relative grid grid-cols-2 md:grid-cols-4 gap-y-12 md:divide-x md:divide-white/10">
                    {stats.map((stat) => (
                        <StatItem
                            key={stat.key}
                            value={stat.value}
                            suffix={stat.suffix}
                            label={t(`stats.${stat.key}`)}
                            start={started}
                        />
                    ))}
                </div>
            </Reveal>
        </section>
    );
}
