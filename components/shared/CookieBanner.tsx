"use client";

import Link from "next/link";
import Script from "next/script";
import { useEffect, useState } from "react";

const CONSENT_KEY = "cookie-consent";
type ConsentValue = "accepted" | "declined";

interface CookieBannerProps {
  gtmId?: string;
  gaId?: string;
  clarityId?: string;
  lang: string;
  labels: {
    message: string;
    accept: string;
    decline: string;
    privacyPolicy: string;
  };
}

export function CookieBanner({
  gtmId,
  gaId,
  clarityId,
  lang,
  labels,
}: CookieBannerProps) {
  const [consent, setConsent] = useState<ConsentValue | null>(null);
  const [show, setShow] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem(CONSENT_KEY) as ConsentValue | null;
    if (stored) {
      setConsent(stored);
    } else {
      setShow(true);
    }
  }, []);

  // Initialize GTM dataLayer before the script loads
  useEffect(() => {
    if (consent === "accepted" && gtmId) {
      const w = window as typeof window & { dataLayer: unknown[] };
      w.dataLayer = w.dataLayer || [];
      w.dataLayer.push({ "gtm.start": Date.now(), event: "gtm.js" });
    }
  }, [consent, gtmId]);

  function accept() {
    localStorage.setItem(CONSENT_KEY, "accepted");
    setConsent("accepted");
    setShow(false);
  }

  function decline() {
    localStorage.setItem(CONSENT_KEY, "declined");
    setConsent("declined");
    setShow(false);
  }

  const isProduction = process.env.NODE_ENV === "production";

  return (
    <>
      {consent === "accepted" && gtmId && (
        <Script
          id="gtm-consent"
          src={`https://www.googletagmanager.com/gtm.js?id=${gtmId}`}
          strategy="afterInteractive"
        />
      )}
      {consent === "accepted" && clarityId && isProduction && (
        // The tag script throws unless the window.clarity queue already exists.
        <Script id="clarity-consent" strategy="afterInteractive">
          {`(function(c,l,a,r,i,t,y){
c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
})(window,document,"clarity","script","${clarityId}");
clarity("consentv2",{ad_Storage:"denied",analytics_Storage:"granted"});`}
        </Script>
      )}
      {consent === "accepted" && gaId && isProduction && (
        <>
          <Script
            id="ga-consent"
            src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`}
            strategy="afterInteractive"
          />
          <Script id="ga-config" strategy="afterInteractive">
            {`window.dataLayer=window.dataLayer||[];
function gtag(){dataLayer.push(arguments);}
gtag("js",new Date());
gtag("config","${gaId}");`}
          </Script>
        </>
      )}

      {show && (
        <section
          aria-label={labels.privacyPolicy}
          className="fixed inset-x-0 bottom-0 z-50 p-3 sm:p-4"
        >
          <div className="mx-auto flex max-w-2xl flex-col items-start gap-3 rounded-lg border border-line-strong bg-panel px-4 py-3 shadow-[0_16px_40px_-16px_rgb(0_0_0/0.6)] sm:flex-row sm:items-center sm:gap-4">
            <p className="flex-1 text-sm text-muted-foreground">
              {labels.message}{" "}
              <Link
                href={`/${lang}/privacy`}
                className="whitespace-nowrap text-foreground underline hover:text-primary"
              >
                {labels.privacyPolicy}
              </Link>
            </p>
            <div className="flex shrink-0 gap-2">
              <button
                type="button"
                onClick={decline}
                className="h-8 rounded-md border border-line-strong px-3 text-[13px] text-foreground transition-colors hover:bg-panel-2"
              >
                {labels.decline}
              </button>
              <button
                type="button"
                onClick={accept}
                className="h-8 rounded-md bg-accent px-4 text-[13px] font-semibold text-accent-foreground transition-colors hover:bg-accent/90"
              >
                {labels.accept}
              </button>
            </div>
          </div>
        </section>
      )}
    </>
  );
}
