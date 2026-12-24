const express = require('express');
const router = express.Router();
const Contact = require('../models/Contact');

// POST /api/join
router.post('/', async (req, res) => {
  try {
    const { name, email, message, interest } = req.body;

    if (!name || !email) {
      return res.status(400).json({ error: 'Name and Email are required.' });
    }

    // Check for existing
    const existing = await Contact.findOne({ email });
    if (existing) {
      return res.status(400).json({ error: 'Email already registered.' });
    }

    const newContact = new Contact({
      fullName: name, // Map 'name' from CTA to 'fullName' in DB
      email,
      interest,
      // Store message in extra field or interest if schema doesn't have it?
      // Schema has: fullName, email, phone, role, experience, interest.
      // We can append message to interest or add 'message' field to schema.
      // Let's append for now to avoid schema migration issues for user if they don't know how.
      interest: interest ? `${interest} - Message: ${message}` : `Message: ${message}`
    });

    await newContact.save();

    res.status(200).json({  
      success: true, 
      message: 'Thank you for your interest! We\'ll get back to you soon.' 
    });
  } catch (error) {
    console.error('Join request error:', error);
    res.status(500).json({ error: 'Server error.' });
  }
});

module.exports = router;
