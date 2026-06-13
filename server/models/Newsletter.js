import mongoose from 'mongoose';

const newsletterSchema = new mongoose.Schema({
  email: {
    type: String,
    required: true,
    unique: true,
    trim: true,
    lowercase: true,
    match: [/^\s*([^\s@]+)@([^\s@]+)\.([^\s@]+)\s*$/, 'Please enter a valid email address'],
  },
}, {
  timestamps: true,
});

const Newsletter = mongoose.model('Newsletter', newsletterSchema);

export default Newsletter;
