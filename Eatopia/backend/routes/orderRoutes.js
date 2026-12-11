const express = require("express");
const router = express.Router();
const Order = require("../models/Order");
const { authMiddleware, requireAdmin } = require("../middleware/authMiddleware");

// Place order
router.post("/place", async (req, res) => {
  try {
    const { dishes, items, totalAmount, paymentMethod, orderType, phoneNumber, customerName } = req.body;
    const normalizedItems = dishes || items;

    if (!normalizedItems?.length || !totalAmount) {
      return res.status(400).json({ error: "Items and total amount are required" });
    }

    if (!phoneNumber || String(phoneNumber).replace(/\D/g, "").length < 10) {
      return res.status(400).json({ error: "A valid 10-digit phone number is required" });
    }

    const order = await Order.create({
      dishes: normalizedItems,
      totalAmount,
      paymentMethod: paymentMethod || "Cash on Delivery",
      orderType: orderType || "Dine-In",
      phoneNumber: String(phoneNumber).trim(),
      customerName: customerName?.trim() || "Guest Customer",
      status: "Pending",
    });

    res.status(201).json(order);
  } catch (error) {
    console.error("Error placing order:", error);
    res.status(500).json({ error: "Failed to place order", message: error.message });
  }
});

// Get all orders
router.get("/", async (req, res) => {
  try {
    const orders = await Order.find()
      .populate("userId", "name email")
      .sort({ createdAt: -1 });
    res.json(orders);
  } catch (error) {
    console.error("Error fetching orders:", error);
    res.status(500).json({ error: "Failed to fetch orders", message: error.message });
  }
});

// Get user's orders
router.get("/my-orders", authMiddleware, async (req, res) => {
  try {
    const orders = await Order.find({ userId: req.user._id }).sort({ createdAt: -1 });
    res.json(orders);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch your orders", message: error.message });
  }
});

// Update order
router.put("/update/:id", authMiddleware, requireAdmin, async (req, res) => {
  try {
    const updated = await Order.findByIdAndUpdate(
      req.params.id,
      { status: req.body.status },
      { new: true, runValidators: true }
    );
    if (!updated) return res.status(404).json({ error: "Order not found" });
    res.json(updated);
  } catch (error) {
    console.error("Error updating order:", error);
    res.status(500).json({ error: "Failed to update order", message: error.message });
  }
});

module.exports = router;