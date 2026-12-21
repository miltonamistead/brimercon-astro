/**
 * Stripe Payment Links for each membership plan (Brimer's Stripe account).
 * Paste each link exactly as Stripe gives it (https://buy.stripe.com/...).
 * A plan with no link shows no Pay button; its request form and phone
 * button stay either way.
 */
export type PlanKey = "essential" | "steward" | "concierge";

export const membershipCheckout: Record<PlanKey, { annual: string; monthly: string }> = {
  essential: {
    annual: "https://buy.stripe.com/4gM5kDgNxbuQfq76I75gc01",
    monthly: "https://buy.stripe.com/4gMbJ168TcyU3HpgiH5gc02",
  },
  steward: {
    annual: "https://buy.stripe.com/5kQbJ17cXcyU5Px0jJ5gc03",
    monthly: "https://buy.stripe.com/00w7sL8h1cyU1zh1nN5gc04",
  },
  concierge: {
    annual: "https://buy.stripe.com/eVqeVd2WHaqM5Px2rR5gc05",
    monthly: "https://buy.stripe.com/6oUcN5cxheH2fq7giH5gc06",
  },
};

export function checkoutLinks(plan: PlanKey) {
  const links = membershipCheckout[plan];
  const ok = (u: string) => /^https:\/\/(buy|checkout)\.stripe\.com\//.test(u);
  return { annual: ok(links.annual) ? links.annual : "", monthly: ok(links.monthly) ? links.monthly : "" };
}
