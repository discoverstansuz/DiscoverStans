import type { MetadataRoute } from "next";

const BASE_URL = "https://discover-stans.uz";
const PRIVATE_PATHS = ["/admin", "/profile", "/login"];
const LOCALE_PREFIXES = ["", "/uz", "/ru", "/de", "/ja"];

export default function robots(): MetadataRoute.Robots {
    return {
        rules: {
            userAgent: "*",
            allow: "/",
            disallow: LOCALE_PREFIXES.flatMap((prefix) =>
                PRIVATE_PATHS.map((path) => `${prefix}${path}`)
            ),
        },
        sitemap: `${BASE_URL}/sitemap.xml`,
        host: BASE_URL,
    };
}
