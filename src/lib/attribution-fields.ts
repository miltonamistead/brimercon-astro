// The ten ad attribution fields every lead form carries (Milton, 2026-12-20).
// Shared by the browser capture (attribution-client.ts), the form markup and /api/lead/.
export const ATTRIBUTION_FIELDS = [
  "gclid",
  "wbraid",
  "gbraid",
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_term",
  "utm_content",
  "landing_page",
  "referrer",
] as const;

export type AttributionField = (typeof ATTRIBUTION_FIELDS)[number];
