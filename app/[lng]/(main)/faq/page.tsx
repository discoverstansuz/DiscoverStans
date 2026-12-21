import Link from "next/link";
import type { Metadata } from "next";
import { ChevronDown, HelpCircle, MessageCircle } from "lucide-react";
import { Reveal } from "@/components/shared/reveal";
import { faqCategories, buildFaqJsonLd } from "@/lib/faq";
import { localizedHref, localeAlternates } from "@/lib/utils";

interface Props {
    params: Promise<{ lng: string }>;
}

const TITLE = "FAQ: Uzbekistan & Central Asia Tours";
const DESCRIPTION =
    "Answers for international travellers: visas and e-visas, booking and payment, cancellation, best season, safety, money and travel tips for Uzbekistan and Central Asia.";

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { lng } = await params;

    return {
        title: TITLE,
        description: DESCRIPTION,
        alternates: localeAlternates(lng, "/faq"),
        openGraph: { title: TITLE, description: DESCRIPTION, url: "/faq" },
        twitter: { card: "summary", title: TITLE, description: DESCRIPTION },
    };
}

export default async function FaqPage({ params }: Props) {
    const { lng } = await params;
    const jsonLd = buildFaqJsonLd();

    return (
        <section className="min-h-screen bg-background pt-28 md:pt-36 pb-16">
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
            />

            <div className="mx-auto max-w-4xl px-4">
                <Reveal className="text-center mb-12">
                    <div className="inline-flex items-center gap-2 text-accent text-sm font-bold tracking-wide uppercase mb-4">
                        <HelpCircle className="h-4 w-4" />
                        FAQ
                    </div>
                    <h1 className="text-4xl md:text-5xl font-semibold text-primary leading-tight">
                        Frequently asked questions
                    </h1>
                    <p className="mt-4 text-muted-foreground text-lg max-w-2xl mx-auto">
                        Everything you need to know before travelling to Uzbekistan and Central Asia with Discover Stans.
                    </p>
                </Reveal>

                <nav aria-label="FAQ categories" className="flex flex-wrap justify-center gap-2 mb-12">
                    {faqCategories.map((category) => (
                        <a
                            key={category.id}
                            href={`#${category.id}`}
                            className="rounded-full border border-border px-4 py-2 text-sm font-medium text-foreground hover:border-accent hover:text-accent transition-colors"
                        >
                            {category.title}
                        </a>
                    ))}
                </nav>

                <div className="space-y-12">
                    {faqCategories.map((category) => (
                        <div key={category.id} id={category.id} className="scroll-mt-28">
                            <h2 className="text-2xl md:text-3xl font-semibold text-primary mb-5">{category.title}</h2>
                            <div className="rounded-2xl border bg-card divide-y divide-border overflow-hidden">
                                {category.items.map((item, i) => (
                                    <details key={i} className="group open:bg-muted/50">
                                        <summary className="flex cursor-pointer list-none items-start justify-between gap-6 p-5 text-base font-semibold text-foreground hover:underline [&::-webkit-details-marker]:hidden">
                                            <span>{item.question}</span>
                                            <ChevronDown className="mt-1 h-4 w-4 shrink-0 text-muted-foreground transition-transform group-open:rotate-180" />
                                        </summary>
                                        <div className="space-y-4 px-5 pb-5 text-sm md:text-base leading-relaxed text-muted-foreground">
                                            {item.answer.map((paragraph, j) => (
                                                <p key={j}>{paragraph}</p>
                                            ))}
                                            <p>
                                                {item.link.lead}{" "}
                                                <Link
                                                    href={localizedHref(lng, item.link.path)}
                                                    className="font-semibold text-accent underline underline-offset-3"
                                                >
                                                    discover-stans.uz
                                                </Link>
                                                .
                                            </p>
                                        </div>
                                    </details>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>

                <Reveal from="scale" className="mt-16 rounded-[2rem] bg-brand-gradient text-white p-10 md:p-14 text-center shadow-2xl shadow-primary/20">
                    <h2 className="text-2xl md:text-4xl font-semibold mb-3">Still have a question?</h2>
                    <p className="text-white/75 mb-8 max-w-md mx-auto">
                        Write to us on WhatsApp or Telegram and a local travel expert will answer you personally.
                    </p>
                    <Link
                        href={localizedHref(lng, "/contact")}
                        className="inline-flex items-center gap-2 rounded-full bg-accent text-white px-8 py-4 font-semibold shadow-lg shadow-black/20 hover:bg-accent/90 transition-all"
                    >
                        <MessageCircle className="h-4 w-4" />
                        Contact us
                    </Link>
                </Reveal>
            </div>
        </section>
    );
}
