"use client";

import { useParams, usePathname } from "next/navigation";
import { siteConfig } from "@/lib/site-config";

// WhatsApp raqami: +998 99 343 40 94 (wa.me faqat raqamlarni qabul qiladi)
const WHATSAPP_NUMBER = siteConfig.contact.whatsapp;

const TEXT: Record<string, { label: string; general: string; tour: string }> = {
    en: {
        label: "Chat on WhatsApp",
        general: "Hi! I'd like to ask about a tour.",
        tour: "Hi! I'm interested in this tour:",
    },
    ru: {
        label: "Написать в WhatsApp",
        general: "Здравствуйте! Хочу узнать о туре.",
        tour: "Здравствуйте! Меня интересует этот тур:",
    },
    uz: {
        label: "WhatsApp orqali yozish",
        general: "Assalomu alaykum! Tur haqida so'ramoqchi edim.",
        tour: "Assalomu alaykum! Shu tur qiziqtirdi:",
    },
    de: {
        label: "Auf WhatsApp schreiben",
        general: "Hallo! Ich habe eine Frage zu einer Reise.",
        tour: "Hallo! Ich interessiere mich für diese Reise:",
    },
    ja: {
        label: "WhatsAppで問い合わせ",
        general: "こんにちは！ツアーについて質問があります。",
        tour: "こんにちは！このツアーに興味があります：",
    },
};

/**
 * Ekranning pastki chap burchagida suzib turadigan WhatsApp tugmasi.
 * O'ng burchakda tawk.to chat oynasi turgani uchun chapga qo'yilgan.
 * Tur sahifasida xabarga avtomatik shu turning havolasi qo'shiladi.
 */
export function WhatsAppButton() {
    const pathname = usePathname();
    const params = useParams<{ lng: string; slug?: string }>();
    const text = TEXT[params.lng ?? "en"] ?? TEXT.en;

    const isTourPage = Boolean(params.slug) && pathname.includes("/tours/");
    const message = isTourPage ? `${text.tour} ${siteConfig.siteUrl}${pathname}` : text.general;
    const href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

    return (
        <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={text.label}
            className="wa-float group fixed bottom-5 left-5 z-50 flex items-center rounded-full bg-[#25D366] text-white shadow-lg shadow-black/20 transition-[transform,box-shadow] duration-300 hover:scale-105 hover:shadow-xl hover:shadow-[#25D366]/40 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#25D366] sm:bottom-6 sm:left-6"
        >
            <span className="wa-float-ring" aria-hidden="true" />
            <span className="relative flex h-14 w-14 items-center justify-center">
                <svg viewBox="0 0 32 32" className="h-7 w-7 fill-current" aria-hidden="true">
                    <path d="M16.004 3C8.82 3 3 8.82 3 16.004c0 2.29.6 4.53 1.74 6.5L3 29l6.68-1.75a12.95 12.95 0 0 0 6.32 1.62h.01C23.18 28.87 29 23.05 29 15.87 29 8.82 23.18 3 16.004 3Zm0 23.68h-.01a10.75 10.75 0 0 1-5.48-1.5l-.39-.23-3.97 1.04 1.06-3.87-.26-.4a10.7 10.7 0 0 1-1.64-5.72c0-5.92 4.82-10.74 10.75-10.74 5.92 0 10.74 4.82 10.74 10.61 0 5.93-4.82 10.81-10.8 10.81Zm5.9-8.05c-.32-.16-1.91-.94-2.2-1.05-.3-.11-.51-.16-.73.16-.21.32-.83 1.05-1.02 1.26-.19.21-.38.24-.7.08-.32-.16-1.36-.5-2.59-1.6-.96-.85-1.6-1.9-1.79-2.22-.19-.32-.02-.49.14-.65.14-.14.32-.38.48-.56.16-.19.21-.32.32-.54.11-.21.05-.4-.03-.56-.08-.16-.73-1.75-1-2.4-.26-.63-.53-.54-.73-.55h-.62c-.21 0-.56.08-.86.4-.3.32-1.13 1.1-1.13 2.69s1.16 3.12 1.32 3.34c.16.21 2.28 3.48 5.52 4.88.77.33 1.37.53 1.84.68.77.25 1.48.21 2.03.13.62-.09 1.91-.78 2.18-1.53.27-.75.27-1.4.19-1.53-.08-.13-.29-.21-.61-.37Z" />
                </svg>
            </span>
            <span className="max-w-0 overflow-hidden whitespace-nowrap text-sm font-semibold opacity-0 transition-all duration-300 group-hover:max-w-56 group-hover:pr-5 group-hover:opacity-100">
                {text.label}
            </span>
        </a>
    );
}
