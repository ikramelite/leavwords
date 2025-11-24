const express = require('express');
const db = require('../dbConfig');
const { normalizePlan, getPlanLimits } = require('../utils/plans');

const router = express.Router();

router.get('/', async (req, res) => {
  try {
    const [user, questions, domainsCount, responsesThisMonth] = await Promise.all([
      db.findUserById(req.user.id),
      db.listQuestions(req.user.id),
      (async () => {
        const u = await db.findUserById(req.user.id);
        const list = Array.isArray(u?.allowed_domains) ? u.allowed_domains : [];
        return list.length;
      })(),
      db.countFeedbackThisMonth(req.user.id),
    ]);

    const plan = normalizePlan(user?.plan_tier);
    const limits = getPlanLimits(plan);

    const result = {
      plan,
      responses: {
        used: responsesThisMonth,
        limit: Number.isFinite(limits.responsesMonthly) ? limits.responsesMonthly : null,
        remaining: Number.isFinite(limits.responsesMonthly) ? Math.max(0, limits.responsesMonthly - responsesThisMonth) : null,
      },
      questions: {
        used: questions.length,
        limit: Number.isFinite(limits.questions) ? limits.questions : null,
        remaining: Number.isFinite(limits.questions) ? Math.max(0, limits.questions - questions.length) : null,
      },
      domains: {
        used: domainsCount,
        limit: Number.isFinite(limits.domains) ? limits.domains : null,
        remaining: Number.isFinite(limits.domains) ? Math.max(0, limits.domains - domainsCount) : null,
      },
      features: {
        designCustomization: !!limits.designCustomization,
        customCss: !!limits.customCss,
      }
    };

    return res.json(result);
  } catch (err) {
    // eslint-disable-next-line no-console
    console.error('Usage error', err);
    return res.status(500).json({ error: 'Failed to load usage' });
  }
});

module.exports = router;


