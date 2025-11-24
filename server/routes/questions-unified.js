const express = require('express');
const db = require('../dbConfig');

const router = express.Router();
const { getPlanLimits, normalizePlan } = require('../utils/plans');

router.get('/', async (req, res) => {
  try {
    const questions = await db.listQuestions(req.user.id);
    return res.json(questions);
  } catch (err) {
    console.error('Questions get error', err);
    return res.status(500).json({ error: 'Failed to load questions' });
  }
});

router.post('/', async (req, res) => {
  const { question_text, placeholder_text, question_type } = req.body;

  if (!question_text || !placeholder_text) {
    return res.status(400).json({ error: 'Question text and placeholder are required' });
  }

  try {
    // Enforce plan question limits before creating
    const [existing, user] = await Promise.all([
      db.listQuestions(req.user.id),
      db.findUserById(req.user.id),
    ]);
    const planTier = normalizePlan(user?.plan_tier);
    const limits = getPlanLimits(planTier);
    if (Number.isFinite(limits.questions) && existing.length >= limits.questions) {
      return res.status(402).json({ error: `Your plan allows up to ${limits.questions} questions. Please upgrade to add more.` });
    }

    const question = await db.createQuestion(req.user.id, {
      question_text,
      placeholder_text,
      question_type: question_type || 'multiple',
      is_active: true
    });
    
    return res.status(201).json(question);
  } catch (err) {
    console.error('Question create error', err);
    return res.status(500).json({ error: 'Failed to create question' });
  }
});

router.put('/:id', async (req, res) => {
  const { id } = req.params;
  const { question_text, placeholder_text, question_type, is_active } = req.body;

  try {
    const question = await db.updateQuestion(id, req.user.id, {
      question_text,
      placeholder_text,
      question_type,
      is_active
    });

    if (!question) {
      return res.status(404).json({ error: 'Question not found' });
    }

    return res.json(question);
  } catch (err) {
    console.error('Question update error', err);
    return res.status(500).json({ error: 'Failed to update question' });
  }
});

router.delete('/:id', async (req, res) => {
  const { id } = req.params;

  try {
    await db.deleteQuestion(id, req.user.id);
    return res.json({ success: true });
  } catch (err) {
    console.error('Question delete error', err);
    return res.status(500).json({ error: 'Failed to delete question' });
  }
});

module.exports = router;
