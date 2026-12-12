import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn, localizedHref } from "@/lib/utils";

interface TourPaginationProps {
    lng: string;
    page: number;
    pages: number;
    /** Joriy filtrlar (search, category, country, destination) — sahifa almashganda saqlanadi */
    query: Record<string, string | undefined>;
    labels: { prev: string; next: string };
}

/** 1 … 4 5 [6] 7 8 … 20 ko'rinishidagi sahifa raqamlari */
function pageWindow(page: number, pages: number): (number | "dots")[] {
    if (pages <= 7) return Array.from({ length: pages }, (_, i) => i + 1);

    const result: (number | "dots")[] = [1];
    const start = Math.max(2, page - 1);
    const end = Math.min(pages - 1, page + 1);

    if (start > 2) result.push("dots");
    for (let i = start; i <= end; i++) result.push(i);
    if (end < pages - 1) result.push("dots");
    result.push(pages);
    return result;
}

export function TourPagination({ lng, page, pages, query, labels }: TourPaginationProps) {
    if (pages <= 1) return null;

    const hrefFor = (target: number) => {
        const params = new URLSearchParams();
        Object.entries(query).forEach(([k, v]) => {
            if (v) params.set(k, v);
        });
        if (target > 1) params.set("page", String(target));
        const qs = params.toString();
        return localizedHref(lng, qs ? `/tours?${qs}` : "/tours");
    };

    const base =
        "inline-flex h-10 min-w-10 items-center justify-center rounded-full px-3 text-sm font-semibold transition-colors";

    return (
        <nav aria-label="Pagination" className="mt-14 flex items-center justify-center gap-1.5 flex-wrap">
            {page > 1 ? (
                <Link href={hrefFor(page - 1)} className={cn(base, "gap-1 ring-1 ring-border hover:bg-muted")}>
                    <ChevronLeft className="h-4 w-4" />
                    <span className="hidden sm:inline">{labels.prev}</span>
                </Link>
            ) : (
                <span className={cn(base, "gap-1 ring-1 ring-border opacity-40")}>
                    <ChevronLeft className="h-4 w-4" />
                    <span className="hidden sm:inline">{labels.prev}</span>
                </span>
            )}

            {pageWindow(page, pages).map((p, i) =>
                p === "dots" ? (
                    <span key={`dots-${i}`} className="px-1 text-muted-foreground">
                        …
                    </span>
                ) : (
                    <Link
                        key={p}
                        href={hrefFor(p)}
                        aria-current={p === page ? "page" : undefined}
                        className={cn(
                            base,
                            p === page
                                ? "bg-primary text-primary-foreground shadow-md shadow-primary/20"
                                : "hover:bg-muted text-foreground"
                        )}
                    >
                        {p}
                    </Link>
                )
            )}

            {page < pages ? (
                <Link href={hrefFor(page + 1)} className={cn(base, "gap-1 ring-1 ring-border hover:bg-muted")}>
                    <span className="hidden sm:inline">{labels.next}</span>
                    <ChevronRight className="h-4 w-4" />
                </Link>
            ) : (
                <span className={cn(base, "gap-1 ring-1 ring-border opacity-40")}>
                    <span className="hidden sm:inline">{labels.next}</span>
                    <ChevronRight className="h-4 w-4" />
                </span>
            )}
        </nav>
    );
}
