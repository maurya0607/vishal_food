import express from 'express';
import Order from '../models/Order.js';
import { authenticateToken } from '../middleware/auth.js';

const router = express.Router();
router.use(authenticateToken);

// GET: my orders
router.get('/my-orders', async (req, res) => {
  try {
    const orders = await Order.find({ userId: req.user.id }).sort({ createdAt: -1 });
    res.json(orders);
  } catch (err) {
    res.status(500).json({ message: 'Server error while fetching your orders.' });
  }
});

// POST: place new cart order
router.post('/', async (req, res) => {
  try {
    const { name, phone, address, items, paymentMethod, paymentStatus } = req.body;

    if (!name || !phone || !address || !items?.length || !paymentMethod) {
      return res.status(400).json({ message: 'All fields including at least one item are required.' });
    }

    // Compute subtotals and total on server side
    let totalAmount = 0;
    const processedItems = items.map((item) => {
      const numericPrice = parseFloat(String(item.price).replace(/[^0-9.]/g, '')) || 0;
      const subtotal = parseFloat((numericPrice * item.quantity).toFixed(2));
      totalAmount += subtotal;
      return { ...item, subtotal };
    });
    totalAmount = parseFloat(totalAmount.toFixed(2));

    const newOrder = new Order({
      userId: req.user.id,
      name: name.trim(),
      phone: phone.trim(),
      address: address.trim(),
      items: processedItems,
      totalAmount,
      paymentMethod,
      paymentStatus: paymentStatus || 'Pending',
      status: 'Pending',
    });

    await newOrder.save();
    res.status(201).json({ message: 'Order placed successfully!', order: newOrder });
  } catch (err) {
    console.error('Order error:', err);
    res.status(500).json({ message: 'Server error while placing your order.' });
  }
});

// PATCH: advance order status
router.patch('/:id/status', async (req, res) => {
  try {
    const validStatuses = ['Pending', 'Preparing', 'Out for Delivery', 'Delivered', 'Cancelled'];
    const { status } = req.body;
    if (!status || !validStatuses.includes(status)) {
      return res.status(400).json({ message: 'Invalid order status.' });
    }

    const order = await Order.findOne({ _id: req.params.id, userId: req.user.id });
    if (!order) return res.status(404).json({ message: 'Order not found.' });

    order.status = status;
    if (status === 'Delivered' && order.paymentMethod === 'Cash on Delivery') {
      order.paymentStatus = 'Paid';
    }
    await order.save();
    res.json({ message: 'Status updated.', order });
  } catch (err) {
    res.status(500).json({ message: 'Server error while updating status.' });
  }
});

// PATCH: submit feedback
router.patch('/:id/feedback', async (req, res) => {
  try {
    const { rating, feedbackText } = req.body;
    if (!rating || rating < 1 || rating > 5) return res.status(400).json({ message: 'Invalid rating.' });

    const order = await Order.findOne({ _id: req.params.id, userId: req.user.id });
    if (!order) return res.status(404).json({ message: 'Order not found.' });
    if (order.status !== 'Delivered') return res.status(400).json({ message: 'Can only review delivered orders.' });

    order.rating = rating;
    order.feedbackText = feedbackText;
    await order.save();
    res.json({ message: 'Feedback submitted.', order });
  } catch (err) {
    res.status(500).json({ message: 'Server error while submitting feedback.' });
  }
});

export default router;
