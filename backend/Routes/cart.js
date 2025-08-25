const express = require("express");
const Cart = require("../Models/Cart");
const Product = require("../Models/Product");
const auth = require("../middleware/auth");
const router = express.Router();

// Get user's cart
router.get("/", auth, async (req, res) => {
  const cart = await Cart.findOne({ user: req.user.id }).populate("items.product");
  res.json(cart || { items: [] });
});

// Add to cart
router.post("/add", auth, async (req, res) => {
  const { productId, quantity } = req.body;

  let cart = await Cart.findOne({ user: req.user.id });
  if (!cart) {
    cart = new Cart({ user: req.user.id, items: [] });
  }

  const itemIndex = cart.items.findIndex(i => i.product.toString() === productId);
  if (itemIndex > -1) {
    cart.items[itemIndex].quantity += quantity;
  } else {
    cart.items.push({ product: productId, quantity });
  }

  await cart.save();
  res.json(cart);
});

// Remove from cart
router.post("/remove", auth, async (req, res) => {
  const { productId } = req.body;

  let cart = await Cart.findOne({ user: req.user.id });
  if (!cart) return res.json({ items: [] });

  cart.items = cart.items.filter(i => i.product.toString() !== productId);
  await cart.save();
  res.json(cart);
});

module.exports = router;
