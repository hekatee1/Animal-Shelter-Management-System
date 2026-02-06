const mongoose = require('mongoose');

const donationSchema = new mongoose.Schema(
  {
    donor: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
    },
    donorName: {
      type: String,
      required: true,
      trim: true,
    },
    donorEmail: {
      type: String,
      required: true,
      trim: true,
      lowercase: true,
    },
    donorPhone: {
      type: String,
      trim: true,
    },
    type: {
      type: String,
      enum: ['funds', 'supplies'],
      default: 'funds',
    },
    amount: {
      type: Number,
      min: 0,
    },
    itemsDescription: {
      type: String,
      trim: true,
    },
    paymentMethod: {
      type: String,
      enum: ['esewa', 'khalti', 'cash', 'bank_transfer'],
      default: 'esewa',
    },
    transactionId: {
      type: String,
      trim: true,
    },
    status: {
      type: String,
      enum: ['pending', 'completed', 'failed'],
      default: 'completed',
    },
    receiptUrl: {
      type: String,
      trim: true,
    },
    message: {
      type: String,
      trim: true,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Donation', donationSchema);

