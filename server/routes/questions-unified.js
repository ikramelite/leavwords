const express = require('express');
const db = require('../dbConfig');

const router = express.Router();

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
