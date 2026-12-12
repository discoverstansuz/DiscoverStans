import { getT } from "next-i18next/server";
import { ContactForm } from "@/components/contact/ContactForm";

interface GetInTouchSectionProps {
    lng: string;
    source: "contact" | "service";
}

export async function GetInTouchSection({ lng, source }: GetInTouchSectionProps) {
    const { t } = await getT("contact", { lng });

    return (
        <div className="bg-muted/50 py-20 md:py-28">
            <div className="mx-auto max-w-2xl px-4 text-center">
                <div className="text-xs font-semibold uppercase tracking-[0.2em] text-accent mb-3">
                    {t("form_subtitle_short")}
                </div>
                <h2 className="text-3xl md:text-5xl font-semibold text-primary">{t("form_title")}</h2>
                <p className="text-muted-foreground mt-4 leading-relaxed max-w-lg mx-auto">{t("form_subtitle")}</p>

                <div className="mt-10 text-left rounded-3xl bg-card ring-1 ring-border/70 shadow-xl shadow-primary/5 p-6 md:p-10">
                    <ContactForm
                        source={source}
                        labels={{
                            name: t("form_name"),
                            email: t("form_email"),
                            message: t("form_message"),
                            submit: t("form_submit"),
                        }}
                    />
                </div>
            </div>
        </div>
    );
}