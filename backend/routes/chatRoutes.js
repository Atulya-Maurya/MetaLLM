const express = require('express');
const { submitQuery, getChats, getChat } = require('../controllers/chatController');
const { protect } = require('../middleware/authMiddleware');
const { queryLimiter } = require('../middleware/rateLimitMiddleware');

const router = express.Router();

router.route('/')
  .post(protect, queryLimiter, submitQuery)
  .get(protect, getChats);

router.route('/:id')
  .get(protect, getChat);

module.exports = router;
