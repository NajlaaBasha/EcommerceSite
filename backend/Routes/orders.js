const express = require("express");
const router = express.Router();
const Order = require("../Models/Order.js");
const Cart = require("../Models/Cart.js"); // assuming you have a Cart model
const auth = require("../middleware/auth.js"); // if you use JWT auth

router.post("/place", auth, async (req, res) => {
  try {
    const userId = req.user.id; // available from auth middleware
    const cart = await Cart.findOne({ user: userId }).populate("items.product");

    if (!cart || cart.items.length === 0) {
      return res.status(400).json({ error: "Cart is empty" });
    }
   const order = new Order({
           user: userId,
           items: cart.items.map((item) => ({
           product: item.product._id,
           quantity: item.quantity,
  })),
  total: cart.items.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  ),
  status: "Pending",
});


    await order.save();

    // clear cart after placing order
    cart.items = [];
    await cart.save();

    res.json({ message: "Order placed successfully", order });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Something went wrong" });
  }
});

// 📌 Get all orders of a user
router.get("/", auth, async (req, res) => {
  try {
    const orders = await Order.find({ user: req.user.id }).populate("items.product");
    res.json(orders);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch orders" });
  }
});

module.exports = router;
