import { getT } from "next-i18next/server";
import { MapPin, Phone, Mail, Smartphone } from "lucide-react";
import { GetInTouchSection } from "@/components/sections/GetInTouchSection";
import { siteConfig, getLocalizedSiteField } from "@/lib/site-config";
import { metaT, localeAlternates } from "@/lib/utils";
import type { Metadata } from "next";
import { Reveal } from "@/components/shared/reveal";

interface Props {
    params: Promise<{ lng: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { lng } = await params;
    const { t } = await getT("contact", { lng });

    const title = metaT(t, "meta_title", "title");
    const description = metaT(t, "meta_description", "location_value");

    return {
        title,
        description,
        alternates: localeAlternates(lng, "/contact"),
        openGraph: {
            title,
            description,
            url: "/contact",
            images: [{ url: "/images/contact_image.png", width: 1200, height: 630, alt: title }],
        },
    };
}

export default async function ContactPage({ params }: Props) {
    const { lng } = await params;
    const { t } = await getT("contact", { lng });

    const { email, phone, phoneSecondary } = siteConfig.contact;
    const companyName = getLocalizedSiteField(siteConfig.companyName, lng);
    const address = getLocalizedSiteField(siteConfig.contact.address, lng);
    const telHref = (value: string) => `tel:${value.replace(/\s+/g, "")}`;
    const mailtoHref = `mailto:${email}`;

    return (
        <div className="min-h-screen bg-background">
            <div className="relative min-h-[60vh] md:min-h-[70vh] flex items-end justify-center overflow-hidden pb-16 md:pb-24 mb-20">
                <img
                    src="/images/contact_image.png"
                    alt={t("title")}
                    className="absolute inset-0 h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/30 to-black/20" />
                <div className="relative z-10 w-full mx-auto max-w-3xl px-4 text-center">
                    <div className="flex items-center justify-center gap-2 text-white text-lg font-medium tracking-wide uppercase mb-4">
                        <MapPin className="h-4 w-4" />
                        {t("eyebrow")}
                    </div>
                    <h1 className="text-4xl md:text-6xl lg:text-7xl font-semibold text-white leading-[1.05]">
                        {t("title")}
                    </h1>
                </div>
            </div>
            <div className="mx-auto max-w-6xl px-4">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-24">
                    <Reveal delay={0} className="rounded-3xl bg-card ring-1 ring-border/70 shadow-sm p-7 hover:shadow-lg transition-shadow">
                        <div className="flex items-center gap-3 mb-5">
                            <span className="h-12 w-12 rounded-2xl bg-accent/10 flex items-center justify-center shrink-0">
                                <MapPin className="h-4.5 w-4.5 text-accent" />
                            </span>
                            <h3 className="font-bold text-primary text-lg">{t("location_title")}</h3>
                        </div>
                        <p className="text-sm font-medium text-foreground">{companyName}</p>
                        <p className="text-sm text-muted-foreground">{address}</p>

                        <div className="mt-4">
                            <p className="text-sm font-medium text-foreground">{t("operator_title")}</p>
                            <p className="text-sm text-muted-foreground">{siteConfig.operator.name}</p>
                        </div>
                    </Reveal>

                    <Reveal delay={110} className="rounded-3xl bg-card ring-1 ring-border/70 shadow-sm p-7 hover:shadow-lg transition-shadow">
                        <div className="flex items-center gap-3 mb-5">
                            <span className="h-12 w-12 rounded-2xl bg-accent/10 flex items-center justify-center shrink-0">
                                <Phone className="h-4.5 w-4.5 text-accent" />
                            </span>
                            <h3 className="font-bold text-primary text-lg">{t("call_title")}</h3>
                        </div>
                        <div className="space-y-3">
                            <div>
                                <div className="flex items-center gap-1.5 text-xs text-muted-foreground mb-0.5">
                                    <Smartphone className="h-3 w-3" />
                                    {t("mobile_label")}
                                </div>
                                <a href={telHref(phone)} className="text-sm text-foreground hover:text-primary">
                                    {phone}
                                </a>
                            </div>
                            {phoneSecondary && (
                                <div>
                                    <div className="text-xs text-muted-foreground mb-0.5">{t("office_label")}</div>
                                    <a href={telHref(phoneSecondary)} className="text-sm text-foreground hover:text-primary">
                                        {phoneSecondary}
                                    </a>
                                </div>
                            )}
                        </div>
                    </Reveal>

                    <Reveal delay={220} className="rounded-3xl bg-card ring-1 ring-border/70 shadow-sm p-7 hover:shadow-lg transition-shadow">
                        <div className="flex items-center gap-3 mb-5">
                            <span className="h-12 w-12 rounded-2xl bg-accent/10 flex items-center justify-center shrink-0">
                                <Mail className="h-4.5 w-4.5 text-accent" />
                            </span>
                            <h3 className="font-bold text-primary text-lg">{t("write_title")}</h3>
                        </div>
                        <div className="space-y-3">
                            <div>
                                <p className="text-sm font-medium text-foreground">{t("quotes_title")}</p>
                                <p className="text-sm text-muted-foreground">
                                    {t("quotes_text")}{" "}
                                    <a href={mailtoHref} className="text-primary hover:underline">
                                        {email}
                                    </a>
                                </p>
                            </div>
                            <div>
                                <p className="text-sm font-medium text-foreground">{t("consulting_title")}</p>
                                <p className="text-sm text-muted-foreground">
                                    {t("consulting_text")}{" "}
                                    <a href={mailtoHref} className="text-primary hover:underline">
                                        {email}
                                    </a>
                                </p>
                            </div>
                        </div>
                    </Reveal>
                </div>
            </div>

            <GetInTouchSection lng={lng} source="contact" />
        </div>
    );
}