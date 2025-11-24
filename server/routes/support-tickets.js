const express = require('express');
const db = require('../dbConfig');
const { validateSupportTicket } = require('../utils/validators');

const router = express.Router();

// Submit a new support ticket
router.post('/', async (req, res) => {
  const { valid, errors, values } = validateSupportTicket(req.body || {});
  if (!valid) {
    return res.status(400).json({ error: errors.join(', ') });
  }

  try {
    const created = await db.createSupportTicket(req.user.id, {
      ...values,
      status: 'open',
    });
    return res.status(201).json({
      message: 'Support ticket submitted successfully',
      ticket: created,
    });
  } catch (err) {
    // eslint-disable-next-line no-console
    console.error('Create support ticket error', err);
    return res.status(500).json({ error: 'Failed to submit support ticket' });
  }
});

module.exports = router;


