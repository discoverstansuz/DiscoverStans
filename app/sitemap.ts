import type { MetadataRoute } from "next";
import { getAllTours } from "@/lib/api";

const BASE_URL = "https://discover-stans.uz";
const STATIC_PATHS = ["", "/tours", "/about", "/services", "/faq", "/contact"];
const LOCALES = ["en", "uz", "ru", "de", "ja"];
const TOURS_TIMEOUT_MS = 8000;

// Re-generate the sitemap at most once an hour instead of on every request.
export const revalidate = 3600;

function withTimeout<T>(promise: Promise<T>, ms: number): Promise<T> {
    return Promise.race([
        promise,
        new Promise<T>((_, reject) =>
            setTimeout(() => reject(new Error("sitemap: tours request timed out")), ms)
        ),
    ]);
}

function localizedUrl(path: string, lng: string) {
    const prefix = lng === "en" ? "" : `/${lng}`;
    return `${BASE_URL}${prefix}${path}`;
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
    const entries: MetadataRoute.Sitemap = [];

    for (const lng of LOCALES) {
        for (const path of STATIC_PATHS) {
            entries.push({
                url: localizedUrl(path, lng),
                lastModified: new Date(),
                changeFrequency: path === "" ? "weekly" : "monthly",
                priority: path === "" ? 1 : 0.7,
            });
        }
    }

    try {
        const items = await withTimeout(getAllTours(), TOURS_TIMEOUT_MS);
        for (const lng of LOCALES) {
            for (const tour of items) {
                entries.push({
                    url: localizedUrl(`/tours/${tour.slug}`, lng),
                    lastModified: new Date(),
                    changeFrequency: "weekly",
                    priority: 0.8,
                });
            }
        }
    } catch (error) {
        // If the backend is down, still serve the static pages instead of a 500.
        console.error("sitemap: failed to load tours", error);
    }

    return entries;
}