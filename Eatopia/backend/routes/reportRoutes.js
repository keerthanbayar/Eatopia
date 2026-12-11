const express = require("express");
const router = express.Router();
const Order = require("../models/Order");

router.get("/amount", async (req, res) => {
  const orders = await Order.find();
  const total = orders.reduce((sum, o) => sum + o.totalAmount, 0);
  res.json({ total });
});

module.exports = router;