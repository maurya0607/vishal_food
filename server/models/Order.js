import mongoose from 'mongoose';

const orderItemSchema = new mongoose.Schema({
  itemName: { type: String, required: true, trim: true },
  image: { type: String },
  price: { type: String, required: true },
  quantity: { type: Number, required: true, min: 1 },
  subtotal: { type: Number, required: true },
}, { _id: false });

const orderSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  name: { type: String, required: true, trim: true },
  phone: { type: String, required: true, trim: true },
  address: { type: String, required: true, trim: true },
  items: {
    type: [orderItemSchema],
    required: true,
    validate: { validator: (v) => v.length > 0, message: 'Order must have at least one item.' },
  },
  totalAmount: { type: Number, required: true },
  paymentMethod: {
    type: String,
    required: true,
    enum: ['Cash on Delivery', 'UPI (Google Pay / PhonePe)', 'Card Payment'],
  },
  paymentStatus: {
    type: String,
    required: true,
    enum: ['Pending', 'Paid', 'Failed'],
    default: 'Pending',
  },
  status: {
    type: String,
    required: true,
    enum: ['Pending', 'Preparing', 'Out for Delivery', 'Delivered', 'Cancelled'],
    default: 'Pending',
  },
  rating: { type: Number, min: 1, max: 5 },
  feedbackText: { type: String, trim: true },
}, { timestamps: true });

const Order = mongoose.model('Order', orderSchema);
export default Order;
