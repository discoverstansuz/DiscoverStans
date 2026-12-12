import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { TawkChat } from "@/components/shared/TawkChat";
import { WhatsAppButton } from "@/components/shared/WhatsAppButton";

export default async function MainLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ lng: string }>;
}) {
  const { lng } = await params;

  return (
    <>
      {/* <style>{`
        @keyframes marquee-scroll {
          0% {
            transform: translateX(0%);
          }
          100% {
            transform: translateX(-100%);
          }
        }
        .animate-marquee-text {
          display: inline-block;
          padding-left: 100%;
          animation: marquee-scroll 30s linear infinite;
        }
        .marquee-wrapper:hover .animate-marquee-text {
          animation-play-state: paused;
        }
      `}</style>

      <div className="marquee-wrapper fixed top-0 left-0 right-0 z-9999 w-full overflow-hidden whitespace-nowrap bg-red-600 py-2 text-sm font-bold text-white shadow-md">
        <span className="animate-marquee-text">
          🚨 OGOHLANTIRISH: Ushbu veb-saytni yaratish xizmati uchun kelishilgan
          to'lov hali amalga oshirilmagan! Qarzdorlik bartaraf etilmagan
          taqdirda sayt faoliyati vaqtincha to'xtatiladi.
        </span>
      </div> */}

      <div>
        <Header />
        <main>{children}</main>
        <Footer lng={lng} />
      </div>

      <WhatsAppButton />
      <TawkChat />
    </>
  );
}