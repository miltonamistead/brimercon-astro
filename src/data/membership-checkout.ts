/**
 * Stripe Payment Links for each membership plan (Brimer's Stripe account).
 * Paste each link exactly as Stripe gives it (https://buy.stripe.com/...).
 * A plan with no link shows no Pay button; its request form and phone
 * button stay either way.
 */
export type PlanKey = "essential" | "steward" | "concierge";

export const membershipCheckout: Record<PlanKey, { annual: string; monthly: string }> = {
  essential: { annual: "", monthly: "" },
  steward: { annual: "", monthly: "" },
  concierge: { annual: "", monthly: "" },
};

export function checkoutLinks(plan: PlanKey) {
  const links = membershipCheckout[plan];
  const ok = (u: string) => /^https:\/\/(buy|checkout)\.stripe\.com\//.test(u);
  return { annual: ok(links.annual) ? links.annual : "", monthly: ok(links.monthly) ? links.monthly : "" };
}
