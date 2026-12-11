const mongoose = require('mongoose');
const paymentSchema = new mongoose.Schema({
  orderId: mongoose.Schema.Types.ObjectId,
  userId: mongoose.Schema.Types.ObjectId,
  amount: Number,
  paymentStatus: String,
  paymentMethod: String
}, { timestamps: true });
module.exports = mongoose.model("Payment", paymentSchema);