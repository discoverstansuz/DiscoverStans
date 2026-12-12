import { cn } from "@/lib/utils";
import { Reveal } from "./reveal";

interface SectionHeadingProps {
    eyebrow?: string;
    title: string;
    subtitle?: string;
    align?: "left" | "center";
    className?: string;
    /** To'q fonda (masalan bg-primary) ishlatilganda */
    inverted?: boolean;
}

/** Barcha bo'limlar uchun bir xil sarlavha: kichik "eyebrow" + katta serif sarlavha + izoh */
export function SectionHeading({
    eyebrow,
    title,
    subtitle,
    align = "left",
    className,
    inverted = false,
}: SectionHeadingProps) {
    return (
        <Reveal className={cn(align === "center" && "text-center mx-auto max-w-2xl", className)}>
            {eyebrow && (
                <div
                    className={cn(
                        "inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] mb-3",
                        inverted ? "text-accent" : "text-accent",
                        align === "center" && "justify-center"
                    )}
                >
                    <span className="h-px w-6 bg-current" />
                    {eyebrow}
                    {align === "center" && <span className="h-px w-6 bg-current" />}
                </div>
            )}
            <h2
                className={cn(
                    "text-3xl md:text-5xl font-semibold leading-tight",
                    inverted ? "text-white" : "text-primary"
                )}
            >
                {title}
            </h2>
            {subtitle && (
                <p
                    className={cn(
                        "mt-4 text-base md:text-lg leading-relaxed",
                        inverted ? "text-white/70" : "text-muted-foreground"
                    )}
                >
                    {subtitle}
                </p>
            )}
        </Reveal>
    );
}
