const express = require('express');
const router = express.Router();
const Contact = require('../models/Contact');

// POST /api/contact - Submit a new contact form
router.post('/', async (req, res) => {
  try {
    const { fullName, email, phone, role, experience, interest } = req.body;

    // Basic validation
    if (!fullName || !email) {
      return res.status(400).json({ error: 'Name and Email are required.' });
    }

    // Check for existing user
    const existingContact = await Contact.findOne({
      $or: [{ email }, { phone }]
    });

    if (existingContact) {
      if (existingContact.email === email) {
        return res.status(400).json({ error: 'Email already registered.' });
      }
      if (existingContact.phone === phone) {
        return res.status(400).json({ error: 'Phone number already registered.' });
      }
    }

    const newContact = await Contact.create({
      fullName,
      email,
      phone,
      role,
      experience,
      interest
    });

    res.status(201).json({ 
      success: true, 
      message: 'Form submitted successfully!', 
      data: newContact 
    });
  } catch (error) {
    console.error('Error submitting form:', error);
    res.status(500).json({ 
      success: false, 
      error: 'Server error, please try again later.' 
    });
  }
});

module.exports = router;
