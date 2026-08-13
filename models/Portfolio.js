const mongoose = require('mongoose');

const contactSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String },
  serviceNeeded: { type: String, required: true },
  message: { type: String },
  date: { type: Date, default: Date.now }
});

const portfolioSchema = new mongoose.Schema({
  portfolioSlug: { type: String, required: true, unique: true }, // Generic key to identify different portfolios
  name: { type: String },
  title: { type: String },
  skills: [{ type: String }],
  experience: [{
    company: String,
    role: String,
    years: String
  }],
  projects: [{
    title: String,
    description: String,
    link: String
  }],
  contacts: [contactSchema] // Contacts embedded directly in the portfolio
}, { timestamps: true });

module.exports = mongoose.model('Portfolio', portfolioSchema);
