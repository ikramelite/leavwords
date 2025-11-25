// Shared plan configuration used by marketing, public pricing, and dashboard pricing.
// Keeping this in one place avoids subtle drift between prices, limits, and feature flags.

export const BASE_PLANS = [
  {
    tier: 'free',
    name: 'Free',
    description: 'Perfect for trying out Feedback-Flow',
    monthlyPrice: 0,
    // yearlyPrice is computed as needed; for free tier it stays 0.
    features: [
      { text: '70 responses/month', included: true },
      { text: '3 questions', included: true },
      { text: 'Basic analytics', included: true },
      { text: '1 domain', included: true },
      { text: 'Exit-intent detection', included: true },
      { text: 'Basic popup behavior', included: true },
      { text: 'Email support', included: true },
      { text: 'Design customization', included: false },
      { text: 'Custom CSS', included: false },
    ],
  },
  {
    tier: 'standard',
    name: 'Standard',
    description: 'Best for growing businesses',
    monthlyPrice: 19.5,
    features: [
      { text: '2,000 responses/month', included: true },
      { text: 'Unlimited questions', included: true },
      { text: 'Analytics & charts', included: true },
      { text: 'Up to 5 domains', included: true },
      { text: 'Exit-intent detection', included: true },
      { text: 'Advanced popup behavior controls', included: true },
      { text: 'Full design customization', included: true },
      { text: 'Custom CSS editor', included: true },
      { text: 'Priority email support', included: true },
    ],
  },
  {
    tier: 'business',
    name: 'Business',
    description: 'For enterprises and high-volume sites',
    monthlyPrice: 29.5,
    features: [
      { text: 'Unlimited responses', included: true },
      { text: 'Unlimited questions', included: true },
      { text: 'Advanced analytics & charts', included: true },
      { text: 'Unlimited domains', included: true },
      { text: 'Exit-intent detection', included: true },
      { text: 'Advanced popup behavior controls', included: true },
      { text: 'Full design customization', included: true },
      { text: 'Custom CSS editor', included: true },
      { text: 'Priority email support', included: true },
    ],
  },
];

// Helper to compute the monthly display price (handles yearly discount).
export function getDisplayPrice(plan, { isYearly, discount = 0.15 } = {}) {
  if (!plan || plan.monthlyPrice === 0) return '$0';
  const yearlyPrice = plan.monthlyPrice * 12 * (1 - (isYearly ? discount : 0));
  const monthly = isYearly ? yearlyPrice / 12 : plan.monthlyPrice;
  return `$${monthly.toFixed(2)}`;
}

// Helper to compute savings text for yearly billing.
export function getYearlySavings(plan, { discount = 0.15 } = {}) {
  if (!plan || plan.monthlyPrice === 0) return null;
  const monthlyCost = plan.monthlyPrice * 12;
  const yearlyCost = plan.monthlyPrice * 12 * (1 - discount);
  const savings = monthlyCost - yearlyCost;
  if (savings <= 0) return null;
  return `Save $${savings.toFixed(0)}/year`;
}


