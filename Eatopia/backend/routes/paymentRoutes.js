const express = require("express");
const router = express.Router();
const Payment = require("../models/Payment");
const Order = require("../models/Order");
const { authMiddleware } = require("../middleware/authMiddleware");

router.post("/process", authMiddleware, async (req, res) => {
  try {
    const { orderId, amount, paymentMethod } = req.body;
    if (!orderId || amount == null) {
      return res.status(400).json({ error: "Order ID and amount are required" });
    }

    const order = await Order.findOne({ _id: orderId, userId: req.user._id });
    if (!order) return res.status(404).json({ error: "Order not found" });

    const payment = await Payment.create({
      orderId,
      userId: req.user._id,
      amount,
      paymentMethod: paymentMethod || "Cash on Delivery",
      paymentStatus: paymentMethod === "Online Payment" ? "Paid" : "Pending",
    });

    res.status(201).json(payment);
  } catch (error) {
    res.status(500).json({ error: "Payment processing failed", message: error.message });
  }
});

router.get("/history", authMiddleware, async (req, res) => {
  try {
    const payments = await Payment.find({ userId: req.user._id }).sort({ createdAt: -1 });
    res.json(payments);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch payment history", message: error.message });
  }
});

module.exports = router;