
const express = require('express');
const router = express.Router();
const User = require('../models/User');
const Chat = require('../models/Chat');
const jwt = require('jsonwebtoken');

// Middleware to verify JWT
function auth(req, res, next) {
  const token = req.headers['authorization'];
  if (!token) return res.status(401).json({ error: 'No token' });
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'secret');
    req.userId = decoded.id;
    next();
  } catch (err) {
    res.status(401).json({ error: 'Invalid token' });
  }
}

// Get logged-in user's contacts
router.get('/contacts', auth, async (req, res) => {
  try {
    const user = await User.findById(req.userId).populate('contacts', 'username email _id');
    res.json(user.contacts);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Middleware to verify JWT
function auth(req, res, next) {
  const token = req.headers['authorization'];
  if (!token) return res.status(401).json({ error: 'No token' });
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'secret');
    req.userId = decoded.id;
    next();
  } catch (err) {
    res.status(401).json({ error: 'Invalid token' });
  }
}


// Add contact by name or email
router.post('/add-contact', auth, async (req, res) => {
  try {
    const { name, email } = req.body;
    if (!name && !email) {
      return res.status(400).json({ error: 'Name or email required' });
    }
    // Find contact by name or email
    const contact = await User.findOne(email ? { email } : { username: name });
    if (!contact) {
      return res.status(404).json({ error: 'Contact not found' });
    }
    const user = await User.findById(req.userId);
    if (!user.contacts.includes(contact._id)) {
      user.contacts.push(contact._id);
      await user.save();
    }
    res.json({ message: 'Contact added', contact: { id: contact._id, username: contact.username, email: contact.email } });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Save chat
router.post('/save-chat', auth, async (req, res) => {
  try {
    const { participants, message } = req.body;
    let chat = await Chat.findOne({ participants: { $all: participants } });
    if (!chat) {
      chat = new Chat({ participants, messages: [] });
    }
    chat.messages.push({ sender: req.userId, text: message });
    await chat.save();
    res.json({ message: 'Chat saved' });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

module.exports = router;
