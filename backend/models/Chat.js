const mongoose = require('mongoose');

const ResponseSchema = new mongoose.Schema({
  model: {
    type: String,
    required: true,
    enum: ['OpenAI', 'Gemini', 'Claude', 'Mistral']
  },
  content: {
    type: String,
    required: true
  },
  durationMs: {
    type: Number
  },
  score: {
    type: Number,
    default: 0
  }
});

const ChatSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.ObjectId,
    ref: 'User',
    required: true
  },
  prompt: {
    type: String,
    required: true
  },
  responses: [ResponseSchema],
  summary: {
    type: String
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Chat', ChatSchema);
