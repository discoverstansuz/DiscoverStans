"use client";

import { useEffect, useId, useRef, useState } from "react";
import { CheckCircle2, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { createBooking } from "@/lib/api";
import { showError } from "@/lib/toast";
import { formatSom } from "@/lib/currency";
import { siteConfig } from "@/lib/site-config";
import type { Booking } from "@/types";

/** Backenddagi CHILD_PRICE_RATIO bilan bir xil bo'lishi kerak. */
const CHILD_PRICE_RATIO = 0.5;

export interface BookingLabels {
    from: string;
    per_person: string;
    date: string;
    adults: string;
    children: string;
    book_now: string;
    booking: string;
    total: string;
    full_name: string;
    email: string;
    phone: string;
    notes: string;
    no_payment: string;
    success_title: string;
    success: string;
    tour_date: string;
    booking_number: string;
    write_whatsapp: string;
    book_again: string;
    error: string;
    som_currency: string;
}

interface BookingCardProps {
    tourId: string;
    price: number;
    currency: string;
    usdRate: number;
    labels: BookingLabels;
    lng: string;
    pricingOptionId?: string;
}

function localToday(): string {
    const now = new Date();
    const pad = (n: number) => String(n).padStart(2, "0");
    return `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
}

function whatsappLink(message?: string): string {
    const base = `https://wa.me/${siteConfig.contact.whatsapp}`;
    return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

export function BookingCard({ tourId, price, currency, usdRate, labels, lng, pricingOptionId }: BookingCardProps) {
    const id = useId();
    const [date, setDate] = useState("");
    const [adults, setAdults] = useState("2");
    const [children, setChildren] = useState("0");
    const [fullName, setFullName] = useState("");
    const [email, setEmail] = useState("");
    const [phone, setPhone] = useState("");
    const [notes, setNotes] = useState("");
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [hasError, setHasError] = useState(false);
    const [confirmed, setConfirmed] = useState<Booking | null>(null);
    const confirmationRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (confirmed) confirmationRef.current?.focus();
    }, [confirmed]);

    const unitPrice = Number(price);
    const total = unitPrice * (Number(adults) + Number(children) * CHILD_PRICE_RATIO);

    async function handleBook(e: React.FormEvent) {
        e.preventDefault();
        setIsSubmitting(true);
        setHasError(false);
        try {
            const booking = await createBooking({
                tour_id: tourId,
                full_name: fullName.trim(),
                email: email.trim(),
                phone: phone.trim(),
                tour_date: date,
                num_adults: Number(adults),
                num_children: Number(children),
                notes: notes.trim() || undefined,
                pricing_option_id: pricingOptionId,
                lang: lng,
            });
            setConfirmed(booking);
            setDate("");
            setNotes("");
        } catch {
            setHasError(true);
            showError(labels.error);
        } finally {
            setIsSubmitting(false);
        }
    }

    if (confirmed) {
        return (
            <div
                ref={confirmationRef}
                tabIndex={-1}
                role="status"
                className="rounded-2xl border border-border p-6 bg-card space-y-4 outline-none"
            >
                <CheckCircle2 className="h-10 w-10 text-accent" aria-hidden="true" />
                <div>
                    <p className="text-lg font-bold text-primary">{labels.success_title}</p>
                    <p className="text-sm text-muted-foreground mt-1">{labels.success}</p>
                </div>
                <dl className="space-y-1.5 text-sm border-y border-border py-3">
                    {[
                        [labels.booking_number, confirmed.booking_number],
                        [labels.tour_date, confirmed.tour_date],
                        [labels.adults, confirmed.num_adults],
                        [labels.children, confirmed.num_children],
                        [labels.total, `${confirmed.total_price} ${confirmed.currency}`],
                    ].map(([term, value]) => (
                        <div key={term} className="flex justify-between gap-3">
                            <dt className="text-muted-foreground">{term}</dt>
                            <dd className="font-semibold text-right">{value}</dd>
                        </div>
                    ))}
                </dl>
                <a
                    href={whatsappLink(`${labels.booking_number}: ${confirmed.booking_number}`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block w-full rounded-full bg-accent text-accent-foreground hover:bg-accent/90 text-center text-sm font-medium py-2"
                >
                    {labels.write_whatsapp}
                </a>
                <Button type="button" variant="ghost" className="w-full" onClick={() => setConfirmed(null)}>
                    {labels.book_again}
                </Button>
            </div>
        );
    }

    const labelClass = "text-xs text-muted-foreground block mb-1.5";

    return (
        <div className="rounded-2xl border border-border p-6 bg-card">
            <div className="mb-5">
                <span className="text-xs text-muted-foreground">{labels.from}</span>
                <div className="flex items-baseline gap-1">
                    <span className="text-3xl font-bold text-primary">${unitPrice}</span>
                    <span className="text-sm text-muted-foreground">/ {labels.per_person}</span>
                </div>
                <p className="text-sm text-muted-foreground mt-0.5">
                    ≈ {formatSom(unitPrice, usdRate)} {labels.som_currency}
                </p>
            </div>

            <form onSubmit={handleBook} className="space-y-3">
                <div>
                    <label htmlFor={`${id}-name`} className={labelClass}>{labels.full_name}</label>
                    <Input
                        id={`${id}-name`}
                        autoComplete="name"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        minLength={2}
                        maxLength={150}
                        required
                    />
                </div>
                <div>
                    <label htmlFor={`${id}-email`} className={labelClass}>{labels.email}</label>
                    <Input
                        id={`${id}-email`}
                        type="email"
                        autoComplete="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                    />
                </div>
                <div>
                    <label htmlFor={`${id}-phone`} className={labelClass}>{labels.phone}</label>
                    <Input
                        id={`${id}-phone`}
                        type="tel"
                        autoComplete="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        minLength={5}
                        maxLength={20}
                        required
                    />
                </div>
                <div>
                    <label htmlFor={`${id}-date`} className={labelClass}>{labels.date}</label>
                    <Input
                        id={`${id}-date`}
                        type="date"
                        value={date}
                        onFocus={(e) => {
                            e.target.min = localToday();
                        }}
                        onChange={(e) => setDate(e.target.value)}
                        required
                    />
                </div>

                <div className="grid grid-cols-2 gap-3">
                    <div>
                        <label htmlFor={`${id}-adults`} className={labelClass}>{labels.adults}</label>
                        <Input
                            id={`${id}-adults`}
                            type="number"
                            min={1}
                            max={100}
                            value={adults}
                            onFocus={(e) => e.target.select()}
                            onChange={(e) => setAdults(e.target.value)}
                            required
                        />
                    </div>
                    <div>
                        <label htmlFor={`${id}-children`} className={labelClass}>{labels.children}</label>
                        <Input
                            id={`${id}-children`}
                            type="number"
                            min={0}
                            max={100}
                            value={children}
                            onFocus={(e) => e.target.select()}
                            onChange={(e) => setChildren(e.target.value)}
                            required
                        />
                    </div>
                </div>

                <div>
                    <label htmlFor={`${id}-notes`} className={labelClass}>{labels.notes}</label>
                    <Textarea
                        id={`${id}-notes`}
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        maxLength={2000}
                    />
                </div>

                <div className="flex items-center justify-between text-sm pt-2 border-t border-border">
                    <span className="text-muted-foreground">{labels.total}</span>
                    <div className="text-right">
                        <span className="font-bold text-primary block">
                            ${total.toFixed(2).replace(/\.00$/, "")} {currency}
                        </span>
                        <span className="text-xs text-muted-foreground">
                            ≈ {formatSom(total, usdRate)} {labels.som_currency}
                        </span>
                    </div>
                </div>

                {hasError && (
                    <p role="alert" className="text-sm text-destructive">
                        {labels.error}{" "}
                        <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="underline">
                            {labels.write_whatsapp}
                        </a>
                    </p>
                )}

                <Button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full rounded-full bg-accent text-accent-foreground hover:bg-accent/90 gap-2"
                >
                    {isSubmitting && <Loader2 className="h-4 w-4 animate-spin" />}
                    {isSubmitting ? labels.booking : labels.book_now}
                </Button>
                <p className="text-xs text-muted-foreground text-center">{labels.no_payment}</p>
            </form>
        </div>
    );
}
