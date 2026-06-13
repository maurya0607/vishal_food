import express from 'express';
import Menu from '../models/Menu.js';

const router = express.Router();

// Get all menu items
router.get('/', async (req, res) => {
  try {
    const menuItems = await Menu.find({});
    res.json(menuItems);
  } catch (error) {
    console.error('Error fetching menu items:', error);
    res.status(500).json({ message: 'Server error while fetching menu items.' });
  }
});

// Add a single menu item (useful utility)
router.post('/', async (req, res) => {
  try {
    const { name, image, time, serves, price, oldPrice } = req.body;
    if (!name || !image || !time || !serves || !price) {
      return res.status(400).json({ message: 'All fields are required' });
    }
    const menuItem = new Menu({ name, image, time, serves, price, oldPrice });
    await menuItem.save();
    res.status(201).json(menuItem);
  } catch (error) {
    console.error('Error adding menu item:', error);
    res.status(500).json({ message: 'Server error while creating menu item.' });
  }
});

export default router;
