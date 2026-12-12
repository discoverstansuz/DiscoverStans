import { Bus, FileCheck2, Compass, Route, ShieldCheck, Building2, type LucideIcon } from "lucide-react";

const ICONS: Record<string, LucideIcon> = {
    transportation: Bus,
    visa_support: FileCheck2,
    tours: Compass,
    itineraries: Route,
    insurance: ShieldCheck,
    corporate: Building2,
};

export function ServiceCard({
    serviceKey,
    title,
    text,
}: {
    serviceKey: string;
    title: string;
    text: string;
}) {
    const Icon = ICONS[serviceKey] ?? Compass;

    return (
        <div className="group h-full rounded-3xl bg-card ring-1 ring-border/70 shadow-sm p-7 hover:shadow-xl hover:shadow-primary/10 hover:-translate-y-1 transition-all duration-300">
            <div className="h-14 w-14 rounded-2xl bg-accent/10 flex items-center justify-center mb-5 group-hover:bg-accent transition-colors">
                <Icon className="h-6 w-6 text-accent group-hover:text-white transition-colors" />
            </div>
            <h3 className="text-lg font-semibold text-primary mb-2">{title}</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">{text}</p>
        </div>
    );
}