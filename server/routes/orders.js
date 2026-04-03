const express = require("express");
const router = express.Router();
const Order = require("../models/Order");
const auth = require("../middleware/auth");

// @route   POST api/orders
// @desc    Create an order
// @access  Private
router.post("/", auth, async (req, res) => {
  try {
    const { items, totalPrice, shippingAddress, paymentStatus } = req.body;
    
    const newOrder = new Order({
      user: req.user.id,
      items,
      totalPrice,
      shippingAddress,
      paymentStatus
    });

    const order = await newOrder.save();
    res.json(order);
  } catch (err) {
    console.error(err.message);
    res.status(500).send("Server Error");
  }
});

// @route   GET api/orders
// @desc    Get logged in user orders OR all orders if admin
// @access  Private
router.get("/", auth, async (req, res) => {
  try {
    if (req.user.role === "admin") {
      const orders = await Order.find().populate("user", ["name", "email"]).sort({ date: -1 });
      return res.json(orders);
    }
    
    const orders = await Order.find({ user: req.user.id }).sort({ date: -1 });
    res.json(orders);
  } catch (err) {
    console.error(err.message);
    res.status(500).send("Server Error");
  }
});

// @route   PUT api/orders/:id/status
// @desc    Update order status
// @access  Private Admin
router.put("/:id/status", auth, async (req, res) => {
  if (req.user.role !== "admin") return res.status(403).json({ msg: "Not authorized" });

  try {
    const { status } = req.body;
    let order = await Order.findById(req.params.id);
    if (!order) return res.status(404).json({ msg: "Order not found" });

    order.status = status;
    await order.save();
    res.json(order);
  } catch (err) {
    console.error(err.message);
    res.status(500).send("Server Error");
  }
});

module.exports = router;
