const mongoose = require('mongoose');

const orderStatusSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true
    },

    description: {
      type: String,
      trim: true
    },

    isActive: {
      type: Boolean,
      default: true
    }
  },
  {
    collection: 'order_statuses',
    timestamps: true
  }
);

module.exports = mongoose.model('OrderStatus', orderStatusSchema);
