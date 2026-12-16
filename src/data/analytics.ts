// Google tracking for Brimer's ads (Milton, 2026-12-15).
//
// One gtag.js, loaded in Base.astro, configures both destinations below. The old GA4
// property G-JN4WLJHEZJ is retired; the IDs live here, not in PUBLIC_GA4_ID, so the
// Vercel variable's value no longer decides which property gets the data. Tag Manager
// GTM-N4VT3XS5 belonged to the old site and is not loaded here.
import { isIndexable } from "@/data/site";

export const GA4_ID = "G-KEFQZSDN84";
export const ADS_ID = "AW-18431020600";

// Google Ads conversion actions (send_to values).
export const ADS_CONVERSION_PHONE_TAP = "AW-18431020600/sJBXCKn2is0dELiczNRE";
export const ADS_CONVERSION_SERVICE_REQUEST = "AW-18431020600/bYflCKz2is0dELiczNRE";

// Tracking loads on the indexable Production build only (PUBLIC_INDEXABLE=true), so
// preview and local builds never send test traffic to live GA4 or Google Ads.
export function trackingEnabled(): boolean {
  return isIndexable();
}
