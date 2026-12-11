"use client";

import Script from "next/script";
import { usePathname } from "next/navigation";
import { GOOGLE_ADS_ID } from "@/lib/analytics";
import { CONSENT_REGIONS, CONSENT_STORAGE_KEY } from "@/lib/consent";

/**
 * Analytics and marketing tags. They are never loaded on private pages: a shared meeting note
 * (/n/<token>) carries its access token in the URL, and every tag would report that URL.
 */
export function isPrivatePath(pathname: string | null): boolean {
  return pathname === "/n" || (pathname?.startsWith("/n/") ?? false);
}

export default function Trackers() {
  const pathname = usePathname();
  if (isPrivatePath(pathname)) return null;
  return (
    <>
      {/* Google tag: consent defaults first, then GA4 + Google Ads. */}
      <Script id="google-tag-init" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          window.gtag = gtag;
          // Consent Mode v2: EEA, UK and Switzerland start denied until the visitor accepts
          // (ConsentBanner); everyone else is granted.
          gtag('consent', 'default', {
            ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied', analytics_storage: 'denied',
            region: ${JSON.stringify(CONSENT_REGIONS)},
            wait_for_update: 500
          });
          gtag('consent', 'default', {
            ad_storage: 'granted', ad_user_data: 'granted', ad_personalization: 'granted', analytics_storage: 'granted'
          });
          try {
            var stored = localStorage.getItem('${CONSENT_STORAGE_KEY}');
            if (stored === 'granted' || stored === 'denied') {
              gtag('consent', 'update', { ad_storage: stored, ad_user_data: stored, ad_personalization: stored, analytics_storage: stored });
            }
          } catch (e) {}
          gtag('set', 'url_passthrough', true);
          gtag('js', new Date());
          gtag('config', 'G-21Y49PCQEZ');
          gtag('config', 'AW-16703603891');
          gtag('config', '${GOOGLE_ADS_ID}');
        `}
      </Script>
      <Script
        src="https://www.googletagmanager.com/gtag/js?id=G-21Y49PCQEZ"
        strategy="afterInteractive"
      />
      {/* Klaviyo Onsite Tracking */}
      <Script
        id="klaviyo-onsite"
        src="https://static.klaviyo.com/onsite/js/ReSdPA/klaviyo.js"
        strategy="afterInteractive"
      />
    </>
  );
}
