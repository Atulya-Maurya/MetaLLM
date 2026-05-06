const Chat = require('../models/Chat');
const { queryModels, generateSummary } = require('../services/aiService');

// @desc    Submit a query to multiple AI models
// @route   POST /api/chat
// @access  Private
exports.submitQuery = async (req, res) => {
  try {
    const { prompt, selectedModels } = req.body;
    console.log(req.body);

    if (!prompt) {
      return res.status(400).json({ success: false, message: 'Please provide a prompt' });
    }

    // Call models in parallel
    const responses = await queryModels(prompt, selectedModels);

    // Generate summary
    const summary = await generateSummary(prompt, responses);

    // Save to database
    const chat = await Chat.create({
      user: req.user.id,
      prompt,
      responses,
      summary
    });

    res.status(200).json({
      success: true,
      data: chat
    });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Server Error', error: err.message });
  }
};

// @desc    Get all chats for logged in user
// @route   GET /api/chat
// @access  Private
exports.getChats = async (req, res) => {
  try {
    const chats = await Chat.find({ user: req.user.id }).sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: chats.length,
      data: chats
    });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Server Error' });
  }
};

// @desc    Get single chat
// @route   GET /api/chat/:id
// @access  Private
exports.getChat = async (req, res) => {
  try {
    const chat = await Chat.findById(req.params.id);

    if (!chat) {
      return res.status(404).json({ success: false, message: 'Chat not found' });
    }

    // Make sure user owns chat
    if (chat.user.toString() !== req.user.id) {
      return res.status(401).json({ success: false, message: 'Not authorized to access this chat' });
    }

    res.status(200).json({
      success: true,
      data: chat
    });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Server Error' });
  }
};
