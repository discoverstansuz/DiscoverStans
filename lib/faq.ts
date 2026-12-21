/**
 * FAQ sahifasi kontenti (faqat ingliz tilida, xalqaro mijozlar uchun).
 * Har bir javob oxirida discover-stans.uz sahifasiga havola bor (`link`).
 * Viza qoidalari 2026-12 holatiga tekshirilgan — o'zgarsa shu yerda yangilang.
 */

export interface FaqItem {
    question: string;
    answer: string[];
    /** Javob oxiridagi havola: chaqiruv matni va sayt ichidagi manzil */
    link: { lead: string; path: string };
}

export interface FaqCategory {
    id: string;
    title: string;
    items: FaqItem[];
}

export const SITE_URL = "https://www.discover-stans.uz";

export const faqCategories: FaqCategory[] = [
    {
        id: "visas",
        title: "Visas & entry",
        items: [
            {
                question: "Do I need a visa to visit Uzbekistan?",
                answer: [
                    "Citizens of the USA, UK, all EU countries, Canada, Australia, Japan, South Korea, Turkey, Malaysia and many other countries can visit Uzbekistan visa-free for up to 30 days. US citizens have been visa-free since 1 January 2026. Your 30 days start on the day you cross the border.",
                ],
                link: { lead: "Not sure about your passport? Send us your nationality and we'll check it for free at", path: "/contact" },
            },
            {
                question: "How do I get an Uzbekistan e-visa if my country is not visa-free?",
                answer: [
                    "Citizens of around 55 countries, including India, Vietnam, Thailand, the Philippines, Egypt and Saudi Arabia, can apply online at the official portal e-visa.gov.uz. A single-entry e-visa costs US$20 and allows a stay of up to 30 days. Apply at least 3 working days before your trip.",
                ],
                link: { lead: "Need help with the documents? Our team will guide you step by step at", path: "/contact" },
            },
            {
                question: "Do I need to register after I arrive?",
                answer: [
                    "Yes, every foreign visitor must be registered at their place of stay. Hotels and guesthouses do this for you automatically through the E-mehmon system, so you only need to show your passport at check-in. Keep the hotel's confirmation until you leave the country.",
                ],
                link: { lead: "We only choose hotels that register guests properly. Book your stay at", path: "/tours" },
            },
            {
                question: "Do I need a visa for Tajikistan, Kazakhstan, Kyrgyzstan or Turkmenistan?",
                answer: [
                    "Tajikistan is visa-free for 30 days for citizens of the USA, Canada, Australia, Japan and most EU countries. UK citizens and some EU citizens need an e-visa (evisa.tj, US$30). The Pamir Highway (GBAO region) needs an extra permit of about US$20, which you can add to the e-visa application.",
                    "Kazakhstan and Kyrgyzstan are visa-free for most Western passports. A Turkmenistan tourist visa requires a letter of invitation arranged through a licensed local agency, and a guide is mandatory.",
                    "Rules change often, so we confirm the current requirements for your passport before you book.",
                ],
                link: { lead: "Ask us at", path: "/contact" },
            },
        ],
    },
    {
        id: "booking",
        title: "Booking & payment",
        items: [
            {
                question: "How do I book a tour?",
                answer: [
                    "Choose a tour or tell us your dream route, then send a request through the website, WhatsApp or Telegram. We reply with a detailed itinerary and a price quote. A booking becomes effective once we confirm it and your payment has been received.",
                ],
                link: { lead: "Start your request at", path: "/tours" },
            },
            {
                question: "How far in advance should I book?",
                answer: [
                    "For spring (April to June) and autumn (September to October), we recommend booking at least 2 to 3 months ahead, because good hotels and trains in Samarkand and Bukhara sell out early. In winter and summer, 2 to 4 weeks is usually enough.",
                ],
                link: { lead: "Last-minute trip? Write to us anyway at", path: "/contact" },
            },
            {
                question: "In which currency are prices, and how do I pay?",
                answer: [
                    "Prices are listed in US dollars (USD) or Uzbek sum (UZS). The final price depends on the number of travellers, hotel category and season, so we always send you a personal quote. Payment is made by bank card, and you receive an official receipt for every payment.",
                ],
                link: { lead: "See the full payment terms in our Public Offer at", path: "/oferta" },
            },
        ],
    },
    {
        id: "cancellation",
        title: "Cancellation & changes",
        items: [
            {
                question: "What is your cancellation policy?",
                answer: [
                    "If you cancel in writing (by email or Telegram) at least 7 days before the tour starts, you get a 100% refund. If you cancel 3 to 6 days before, you get a 50% refund. Cancellations less than 48 hours before the start, or a no-show, are not refunded, except for force majeure or illness with medical documents.",
                    "If we have to cancel a tour, you get a full refund or, if you prefer, a new date. Card refunds usually take 5 to 14 business days.",
                ],
                link: { lead: "Read the full terms in our Public Offer at", path: "/oferta" },
            },
            {
                question: "Can I change my dates or itinerary after booking?",
                answer: [
                    "Yes. Private tours are flexible, and we will do our best to move your dates or add a city, subject to availability. If hotel or ticket prices change, we tell you the difference before confirming.",
                ],
                link: { lead: "Write to us any time through", path: "/contact" },
            },
            {
                question: "What happens if my flight is delayed or cancelled?",
                answer: [
                    "Tell us as soon as you know. Our driver tracks your flight and waits for you, and we rearrange the first day of the programme where possible. We recommend travel insurance that covers delays and cancellations.",
                ],
                link: { lead: "Your team on the ground is always one message away at", path: "/contact" },
            },
        ],
    },
    {
        id: "tours",
        title: "Our tours",
        items: [
            {
                question: "What is the difference between private and group tours?",
                answer: [
                    "A private tour is only for you and your companions: your own guide, your own car, your own pace and the dates you choose. A group tour joins you with other travellers on fixed dates and costs less per person.",
                ],
                link: { lead: "Compare options at", path: "/tours" },
            },
            {
                question: "What is included in the tour price?",
                answer: [
                    "Inclusions differ by tour and are listed on each tour page and in your quote. Typically included are hotel accommodation, transfers, private transport with a driver, an English-speaking guide and the programme's entrance tickets. International flights, personal expenses and tips are usually not included.",
                ],
                link: { lead: "See tour details at", path: "/tours" },
            },
            {
                question: "Can you create a custom itinerary?",
                answer: [
                    "Yes, most of our trips are tailor-made. Tell us your dates, budget, interests (history, food, crafts, hiking, photography) and the cities you want to see, and we will design a route for you.",
                ],
                link: { lead: "Ask for a custom plan at", path: "/contact" },
            },
            {
                question: "Are your guides English-speaking?",
                answer: [
                    "Yes. Our guides are local experts who speak fluent English. Guides in other languages can be arranged on request, so please ask when booking.",
                ],
                link: { lead: "Meet our team at", path: "/about" },
            },
            {
                question: "How do we travel between cities?",
                answer: [
                    "The fastest way between Tashkent, Samarkand and Bukhara is the Afrosiyob high-speed train, about 2 hours from Tashkent to Samarkand. For Khiva and mountain areas we use comfortable private cars or minivans with experienced drivers. We book all tickets for you.",
                ],
                link: { lead: "Plan your route at", path: "/tours" },
            },
            {
                question: "What kind of hotels do you use?",
                answer: [
                    "We offer cosy family-run guesthouses in historic centres, comfortable 3-star hotels and 4 to 5-star hotels. In remote areas you can stay in yurt camps or with local families.",
                ],
                link: { lead: "Choose your comfort level at", path: "/tours" },
            },
            {
                question: "Is the trip suitable for children and older travellers?",
                answer: [
                    "Yes. We adapt the pace, walking time and transport to your family or group, and we can arrange child seats on request.",
                ],
                link: { lead: "Tell us about any special needs at", path: "/contact" },
            },
            {
                question: "Can I combine Uzbekistan with other Central Asian countries?",
                answer: [
                    "Absolutely, multi-country Silk Road trips are our speciality. Popular combinations are Uzbekistan with Tajikistan (Seven Lakes, Penjikent, Pamir Highway), Kyrgyzstan (Issyk-Kul and nomad culture) or Kazakhstan (Almaty and Charyn Canyon). We handle border crossings, transfers and visa advice.",
                ],
                link: { lead: "Discover multi-country routes at", path: "/tours" },
            },
        ],
    },
    {
        id: "tips",
        title: "Travel tips",
        items: [
            {
                question: "When is the best time to visit Uzbekistan?",
                answer: [
                    "The best seasons are spring (April to early June) and autumn (September to October), with warm days of 20 to 30°C. Summer (July and August) is very hot, often above 40°C, but quieter. Winter is cold but peaceful, with empty sights and lower prices.",
                ],
                link: { lead: "Find the right tour for your season at", path: "/tours" },
            },
            {
                question: "Is Uzbekistan safe for tourists?",
                answer: [
                    "Yes, Uzbekistan is considered a safe and welcoming destination, and local people are famous for their hospitality. Tourist police patrol the main sights in Samarkand, Bukhara and Khiva. As anywhere, watch your belongings in crowded bazaars and use official taxis or our transfers.",
                ],
                link: { lead: "Travel with a local team you can reach 24/7 at", path: "/contact" },
            },
            {
                question: "What currency is used, and can I pay by card?",
                answer: [
                    "The currency is the Uzbek sum (UZS). Visa and Mastercard are accepted in most hotels, larger restaurants and shops in big cities, and ATMs are easy to find in Tashkent, Samarkand and Bukhara. Bring some cash in US dollars or euros for bazaars and rural areas, and exchange it only at banks or official exchange offices.",
                ],
                link: { lead: "Get more practical tips at", path: "/services" },
            },
            {
                question: "What should I wear?",
                answer: [
                    "Uzbekistan is a secular country with a Muslim culture, and dress in cities is relaxed. When visiting mosques, mausoleums and madrasas, cover your shoulders and knees; women may want a light scarf. Comfortable walking shoes are a must, plus a hat and sunscreen in summer.",
                ],
                link: { lead: "Ask us for packing advice at", path: "/contact" },
            },
            {
                question: "Will my phone work? Can I get a local SIM card?",
                answer: [
                    "You can buy a local SIM card (Ucell, Beeline, Mobiuz or Uzmobile) at the airport or in city shops with your passport. Mobile internet is fast and cheap in cities, and Wi-Fi is available in most hotels and cafés.",
                ],
                link: { lead: "We can help you get a SIM on arrival. Just ask at", path: "/contact" },
            },
            {
                question: "Do I need travel insurance?",
                answer: [
                    "We strongly recommend travel insurance that covers medical care, trip cancellation and, for mountain trips, hiking at altitude. Insurance is your own responsibility and is not included in the tour price.",
                ],
                link: { lead: "Plan a worry-free trip with", path: "/tours" },
            },
            {
                question: "What about food for vegetarians or special diets?",
                answer: [
                    "Uzbek cuisine is meat-rich (plov, shashlik, samsa), but vegetarian dishes, fresh salads, bread, fruit and dried fruit are easy to find. Tell us about any diet or allergy and we will inform restaurants and host families in advance.",
                ],
                link: { lead: "Taste the Silk Road with us at", path: "/tours" },
            },
        ],
    },
    {
        id: "contact",
        title: "Contact",
        items: [
            {
                question: "How can I contact you?",
                answer: [
                    "The fastest way is WhatsApp +998 99 343 40 94 or Telegram t.me/discoverstans. You can also use the live chat on our website. During your trip our team is available 24/7.",
                ],
                link: { lead: "Say hello at", path: "/contact" },
            },
            {
                question: "Where are you located?",
                answer: [
                    "Our office is in Samarkand, the heart of the Silk Road, and our guides and drivers work across Uzbekistan and neighbouring countries.",
                ],
                link: { lead: "Find us at", path: "/contact" },
            },
        ],
    },
];

/** FAQPage JSON-LD (schema.org) — sahifadagi matn bilan bir xil bo'lishi shart. */
export function buildFaqJsonLd() {
    return {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: faqCategories.flatMap((category) =>
            category.items.map((item) => ({
                "@type": "Question",
                name: item.question,
                acceptedAnswer: {
                    "@type": "Answer",
                    text: `${item.answer.join(" ")} ${item.link.lead} <a href="${SITE_URL}${item.link.path}">discover-stans.uz</a>.`,
                },
            }))
        ),
    };
}
