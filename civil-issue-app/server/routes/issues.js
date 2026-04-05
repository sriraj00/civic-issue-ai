const express = require('express');
const multer = require('multer');
const path = require('path');
const Issue = require('../models/Issue');
const auth = require('../middleware/auth');

const router = express.Router();

// Multer setup for image upload
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/');
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname));
  }
});
const upload = multer({ storage });

// Report Issue
router.post('/report', auth, upload.single('image'), async (req, res) => {
  const { title, description, latitude, longitude, issueType } = req.body;
  const image = req.file ? req.file.path : null;
  // Simulate AI
  const priorities = ['Low', 'Medium', 'High'];
  const credibilityScores = ['Real', 'Duplicate', 'Suspicious'];
  const priority = priorities[Math.floor(Math.random() * priorities.length)];
  const credibilityScore = credibilityScores[Math.floor(Math.random() * credibilityScores.length)];
  try {
    const issue = new Issue({
      title,
      description,
      image,
      location: { latitude: parseFloat(latitude), longitude: parseFloat(longitude) },
      issueType,
      priority,
      credibilityScore,
      user: req.user.id
    });
    await issue.save();
    res.status(201).json(issue);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Get Issues
router.get('/', auth, async (req, res) => {
  try {
    const issues = await Issue.find({ user: req.user.id }).populate('user', 'name email');
    res.json(issues);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Get All Issues (for admin)
router.get('/all', async (req, res) => {
  try {
    const issues = await Issue.find().populate('user', 'name email');
    res.json(issues);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Update Status
router.put('/:id', async (req, res) => {
  const { status } = req.body;
  try {
    const issue = await Issue.findByIdAndUpdate(req.params.id, { status }, { new: true });
    res.json(issue);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;