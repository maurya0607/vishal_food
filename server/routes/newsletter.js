import express from 'express';
import Newsletter from '../models/Newsletter.js';

const router = express.Router();

// Subscribe to newsletter
router.post('/', async (req, res) => {
  try {
    const { email } = req.body;
    if (!email) {
      return res.status(400).json({ message: 'Email address is required.' });
    }

    const trimmedEmail = email.trim().toLowerCase();
    const existing = await Newsletter.findOne({ email: trimmedEmail });
    if (existing) {
      return res.status(200).json({ message: 'You are already subscribed to our newsletter!' });
    }

    const newSubscription = new Newsletter({ email: trimmedEmail });
    await newSubscription.save();

    res.status(201).json({ message: 'Subscribed successfully! Check your inbox for your 25% off code.' });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(200).json({ message: 'You are already subscribed to our newsletter!' });
    }
    console.error('Newsletter error:', error);
    res.status(500).json({ message: 'Server error. Please try again later.' });
  }
});

export default router;
