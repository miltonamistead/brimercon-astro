// Ad attribution for lead forms (Milton, 2026-12-20). Browser only.
//
// Records which ad or campaign brought a visitor, so each service request can carry it.
// Backend attribution only: the phone number never changes and nothing here talks to a
// third party. Values live in sessionStorage and in a first-party cookie (brimer_attr,
// 90 days). Rule: the latest paid touch wins; otherwise the first touch is kept, so moving
// between pages never erases the original source. Any storage failure is swallowed so the
// form always submits.

import { ATTRIBUTION_FIELDS, type AttributionField } from "@/lib/attribution-fields";

export type Attribution = Partial<Record<AttributionField, string>> & { captured_at?: string; paid?: boolean };

const URL_PARAMS = ATTRIBUTION_FIELDS.filter((f) => f !== "landing_page" && f !== "referrer");
const KEY = "brimer_attr";
const MAX_AGE = 90 * 24 * 60 * 60;
const MAX_LEN = 500;
// Browsers drop a cookie over about 4 KB, so the stored copy is kept under that.
const MAX_COOKIE = 3800;

const clean = (value: string) => value.replace(/[\u0000-\u001f\u007f]/g, "").trim().slice(0, MAX_LEN);

function readCookie(): Attribution | null {
  try {
    const hit = document.cookie.split("; ").find((part) => part.startsWith(`${KEY}=`));
    return hit ? (JSON.parse(decodeURIComponent(hit.slice(KEY.length + 1))) as Attribution) : null;
  } catch {
    return null;
  }
}

function readSession(): Attribution | null {
  try {
    const raw = sessionStorage.getItem(KEY);
    return raw ? (JSON.parse(raw) as Attribution) : null;
  } catch {
    return null;
  }
}

function write(attr: Attribution) {
  try {
    sessionStorage.setItem(KEY, JSON.stringify(attr));
  } catch {
    /* storage blocked */
  }
  try {
    let copy: Attribution = { ...attr };
    let value = encodeURIComponent(JSON.stringify(copy));
    if (value.length > MAX_COOKIE) {
      // Keep the ad IDs and campaign; give up the longest free-text fields first.
      copy = { ...copy, referrer: "", landing_page: (copy.landing_page ?? "").slice(0, 200) };
      value = encodeURIComponent(JSON.stringify(copy));
    }
    if (value.length <= MAX_COOKIE) {
      document.cookie = `${KEY}=${value}; Max-Age=${MAX_AGE}; Path=/; SameSite=Lax; Secure`;
    }
  } catch {
    /* cookies blocked */
  }
}

function current(): Attribution {
  const params = new URLSearchParams(location.search);
  const attr: Attribution = {};
  for (const name of URL_PARAMS) {
    const value = params.get(name);
    if (value) attr[name] = clean(value);
  }
  attr.landing_page = clean(location.pathname + location.search);
  attr.referrer = clean(document.referrer || "");
  attr.captured_at = new Date().toISOString();
  const medium = (attr.utm_medium ?? "").toLowerCase();
  attr.paid = Boolean(attr.gclid || attr.wbraid || attr.gbraid || ["cpc", "ppc", "paid"].includes(medium));
  return attr;
}

let cached: Attribution | null = null;

/** Runs once per page load: restore, then apply the latest-paid-touch rule. */
export function captureAttribution(): Attribution | null {
  try {
    const session = readSession();
    const stored = session ?? readCookie();
    const now = current();
    let result: Attribution;
    if (now.paid) result = now;
    else if (!stored) result = now;
    else result = stored;
    // Write when something changed, or to restore sessionStorage from the cookie.
    if (result !== stored || !session) write(result);
    cached = result;
    return result;
  } catch {
    return null;
  }
}

/** The stored attribution, re-read so a change in another tab is picked up. */
export function getAttribution(): Attribution | null {
  return readSession() ?? readCookie() ?? cached;
}

/** Fills the hidden attribution inputs of one form. */
export function fillAttributionInputs(form: HTMLFormElement) {
  try {
    const attr = getAttribution() ?? {};
    for (const name of ATTRIBUTION_FIELDS) {
      const input = form.querySelector<HTMLInputElement>(`input[name="${name}"]`);
      if (input) input.value = typeof attr[name] === "string" ? (attr[name] as string) : "";
    }
  } catch {
    /* never block a submit */
  }
}

captureAttribution();
