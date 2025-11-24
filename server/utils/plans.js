const PLAN_LIMITS = {
  free: {
    responsesMonthly: 70,
    domains: 1,
    questions: 3,
    designCustomization: false,
    customCss: false,
  },
  standard: {
    responsesMonthly: 2000,
    domains: 5,
    questions: Infinity, // unlimited
    designCustomization: true,
    customCss: true,
  },
  business: {
    responsesMonthly: Infinity, // unlimited
    domains: Infinity,
    questions: Infinity,
    designCustomization: true,
    customCss: true,
  },
};

function normalizePlan(planTier) {
  const key = String(planTier || 'free').toLowerCase();
  return key === 'standard' || key === 'business' ? key : 'free';
}

function getPlanLimits(planTier) {
  return PLAN_LIMITS[normalizePlan(planTier)];
}

module.exports = { PLAN_LIMITS, getPlanLimits, normalizePlan };


