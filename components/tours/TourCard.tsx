"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useT } from "next-i18next/client";
import { MapPin, ArrowUpRight, Clock } from "lucide-react";
import { getMediaUrl } from "@/lib/media";
import { localizedText, localizedHref } from "@/lib/utils";
import type { Tour } from "@/types";
import { TourImagePlaceholder } from "@/components/tours/TourImagePlaceholder";

function formatPrice(price: string | number) {
    const n = typeof price === "number" ? price : Number.parseFloat(price);
    if (!Number.isFinite(n)) return String(price);
    // $175.00 → $175, $2440 → $2,440
    return n.toLocaleString("en-US", { maximumFractionDigits: n % 1 === 0 ? 0 : 2 });
}

export function TourCard({ tour, viewLabel }: { tour: Tour; viewLabel: string }) {
    const params = useParams<{ lng: string }>();
    const lng = params.lng ?? "en";
    const { t } = useT("tours");
    const imageUrl = getMediaUrl(tour.cover_image ?? tour.images?.[0]);

    const title = localizedText(tour.title, lng);
    const shortDescription = localizedText(tour.short_description, lng);
    const countryName = tour.countries?.[0] ? localizedText(tour.countries[0].name, lng) : "";
    const days = tour.duration_days ?? 0;

    return (
        <Link
            href={localizedHref(lng, `/tours/${tour.slug}`)}
            className="group flex flex-col rounded-3xl overflow-hidden bg-card ring-1 ring-border/70 shadow-sm hover:shadow-xl hover:shadow-primary/10 hover:-translate-y-1 transition-all duration-300"
        >
            <div className="relative aspect-4/3 bg-muted overflow-hidden">
                {imageUrl ? (
                    <img
                        src={imageUrl}
                        alt={title}
                        loading="lazy"
                        className="h-full w-full object-cover group-hover:scale-[1.08] transition-transform duration-1000 ease-out"
                    />
                ) : (
                    <TourImagePlaceholder className="h-full w-full" />
                )}
                <div className="absolute inset-0 bg-linear-to-t from-black/60 via-black/0 to-black/0 transition-opacity duration-500 group-hover:opacity-80" />
                <span className="card-shine" aria-hidden="true" />

                {countryName && (
                    <div className="absolute top-3 left-3 flex items-center gap-1 rounded-full bg-black/40 backdrop-blur-md px-3 py-1 text-xs font-medium text-white transition-all duration-300 group-hover:bg-primary/80 group-hover:translate-x-0.5">
                        <MapPin className="h-3 w-3" />
                        {countryName}
                    </div>
                )}

                {days > 0 && (
                    <div className="absolute bottom-3 left-3 flex items-center gap-1.5 text-xs font-semibold text-white transition-transform duration-300 group-hover:-translate-y-0.5">
                        <Clock className="h-3.5 w-3.5" />
                        {days} {t("days_short")}
                    </div>
                )}
            </div>

            <div className="flex flex-1 flex-col p-5">
                <h3 className="text-lg font-semibold text-foreground leading-snug line-clamp-2 mb-2 group-hover:text-primary transition-colors">
                    {title}
                </h3>
                {shortDescription && (
                    <p className="text-sm text-muted-foreground line-clamp-2 mb-4">{shortDescription}</p>
                )}

                <div className="mt-auto flex items-end justify-between gap-3 pt-4 border-t border-border/70">
                    <div>
                        <div className="text-[11px] uppercase tracking-wider text-muted-foreground">{t("from")}</div>
                        <div className="text-xl font-bold text-primary">${formatPrice(tour.price)}</div>
                    </div>
                    <span className="flex items-center gap-1 rounded-full bg-accent/10 px-3.5 py-2 text-sm font-semibold text-accent group-hover:bg-accent group-hover:text-white transition-colors">
                        {viewLabel}
                        <ArrowUpRight className="h-3.5 w-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                    </span>
                </div>
            </div>
        </Link>
    );
}
