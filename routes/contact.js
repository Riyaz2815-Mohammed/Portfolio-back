const express = require('express');
const { verifyToken, isAdmin } = require('../middleware/auth');
const Portfolio = require('../models/Portfolio'); // Contacts are now embedded in the Portfolio model

const router = express.Router();

// @route   POST /api/contact/:slug
// @desc    Submit a contact form for a specific portfolio
// @access  Public
router.post('/:slug', async (req, res) => {
  try {
    const { name, email, serviceNeeded, message } = req.body;

    if (!name || !serviceNeeded) {
      return res.status(400).json({ message: 'Name and service needed are required' });
    }

    const portfolio = await Portfolio.findOne({ portfolioSlug: req.params.slug });
    
    if (!portfolio) {
      return res.status(404).json({ message: 'Portfolio not found' });
    }

    // Push the new contact submission to the embedded contacts array
    portfolio.contacts.push({
      name,
      email,
      serviceNeeded,
      message
    });

    await portfolio.save();

    res.status(201).json({
      message: 'Contact form submitted successfully!'
    });
  } catch (error) {
    console.error('Contact submission error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   GET /api/contact/:slug
// @desc    View all contact submissions for a specific portfolio
// @access  Private/Admin
router.get('/:slug', verifyToken, isAdmin, async (req, res) => {
  try {
    const portfolio = await Portfolio.findOne({ portfolioSlug: req.params.slug });
    
    if (!portfolio) {
      return res.status(404).json({ message: 'Portfolio not found' });
    }

    // Return the contacts, sorted by newest first
    const contacts = portfolio.contacts.sort((a, b) => b.date - a.date);
    res.json(contacts);
  } catch (error) {
    console.error('Fetch contacts error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
