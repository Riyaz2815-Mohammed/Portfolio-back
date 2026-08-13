const express = require('express');
const { verifyToken, isAdmin } = require('../middleware/auth');
const Portfolio = require('../models/Portfolio');

const router = express.Router();

// @route   GET /api/portfolio/:slug
// @desc    Get specific portfolio details by its unique slug
// @access  Public
router.get('/:slug', async (req, res) => {
  try {
    const portfolio = await Portfolio.findOne({ portfolioSlug: req.params.slug });
    
    if (!portfolio) {
      return res.status(404).json({ message: 'Portfolio not found.' });
    }

    res.json(portfolio);
  } catch (error) {
    console.error('Fetch portfolio error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   PUT /api/portfolio/:slug
// @desc    Update specific portfolio details (skills, experience, etc.)
// @access  Private/Admin
router.put('/:slug', verifyToken, isAdmin, async (req, res) => {
  try {
    const { name, title, skills, experience, projects } = req.body;

    const updateFields = {};
    if (name) updateFields.name = name;
    if (title) updateFields.title = title;
    if (skills) updateFields.skills = skills;
    if (experience) updateFields.experience = experience;
    if (projects) updateFields.projects = projects;

    // Update the specific portfolio by slug. If it doesn't exist, create it (upsert)
    const portfolio = await Portfolio.findOneAndUpdate(
      { portfolioSlug: req.params.slug },
      { $set: updateFields },
      { new: true, upsert: true }
    );

    res.json({
      message: 'Portfolio updated successfully',
      portfolio
    });
  } catch (error) {
    console.error('Update portfolio error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
