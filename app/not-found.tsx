"use client";

import { usePathname } from "next/navigation";
import i18nConfig from "../i18n.config";
import { NotFoundView } from "@/components/shared/NotFoundView";
import "./globals.css";

export default function RootNotFound() {
    const pathname = usePathname() ?? "/";
    const segments = pathname.split("/").filter(Boolean);
    const currentLocale = i18nConfig.supportedLngs.includes(segments[0])
        ? segments[0]
        : i18nConfig.fallbackLng;

    return (
        <html lang={currentLocale}>
            <body className="antialiased">
                <NotFoundView />
            </body>
        </html>
    );
}
