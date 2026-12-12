import Script from "next/script";

// tawk.to jonli chat oynasi.
// ID'lar tawk.to panelidan olinadi: Administration → Chat Widget → Direct Chat Link
// (https://tawk.to/chat/PROPERTY_ID/WIDGET_ID).
// Bu ID'lar maxfiy emas: ular baribir sahifa kodida hammaga ko'rinadi.
// Boshqa widget kerak bo'lsa, NEXT_PUBLIC_TAWK_PROPERTY_ID / NEXT_PUBLIC_TAWK_WIDGET_ID
// orqali almashtirish mumkin.
const PROPERTY_ID =
  process.env.NEXT_PUBLIC_TAWK_PROPERTY_ID || "6b1856c01540c041d6ca0728";
const WIDGET_ID = process.env.NEXT_PUBLIC_TAWK_WIDGET_ID || "1k9bh5oso";

export function TawkChat() {
  if (!PROPERTY_ID) return null;

  return (
    <Script id="tawk-to" strategy="lazyOnload">
      {`
        var Tawk_API = Tawk_API || {}, Tawk_LoadStart = new Date();
        (function () {
          var s1 = document.createElement("script");
          s1.async = true;
          s1.src = "https://embed.tawk.to/${PROPERTY_ID}/${WIDGET_ID}";
          s1.charset = "UTF-8";
          s1.setAttribute("crossorigin", "*");
          document.body.appendChild(s1);
        })();
      `}
    </Script>
  );
}
