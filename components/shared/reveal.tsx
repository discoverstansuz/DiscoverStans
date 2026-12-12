"use client";

import { useEffect, useRef, useState, type ElementType, type ReactNode } from "react";
import { cn } from "@/lib/utils";

interface RevealProps {
    children: ReactNode;
    className?: string;
    /** Kechikish (ms) — ketma-ket kartochkalar uchun */
    delay?: number;
    /** Qaysi yo'nalishdan chiqib keladi */
    from?: "bottom" | "left" | "right" | "scale";
    as?: ElementType;
}

/**
 * Element ekranga kirganda silliq paydo bo'ladi (bir marta).
 * Server komponentlar ichida ham ishlatsa bo'ladi.
 */
export function Reveal({ children, className, delay = 0, from = "bottom", as: Tag = "div" }: RevealProps) {
    const ref = useRef<HTMLElement>(null);
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        const el = ref.current;
        if (!el) return;
        if (typeof IntersectionObserver === "undefined") {
            setVisible(true);
            return;
        }
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setVisible(true);
                    observer.disconnect();
                }
            },
            { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
        );
        observer.observe(el);
        return () => observer.disconnect();
    }, []);

    return (
        <Tag
            ref={ref}
            data-from={from}
            className={cn("reveal", visible && "is-visible", className)}
            style={delay ? { transitionDelay: `${delay}ms` } : undefined}
        >
            {children}
        </Tag>
    );
}
