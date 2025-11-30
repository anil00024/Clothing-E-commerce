import express from "express";
import Order from "../models/Order.js";
import Cart from "../models/Cart.js";
import auth from "../middleware/auth.js";

const router = express.Router();

// Checkout → create order (mock payment)
router.post("/checkout", auth, async (req, res) => {
  try {
    const { paymentMethod, shippingAddress } = req.body;
    const cart = await Cart.findOne({ user: req.user.id }).populate("items.product");

    if (!cart || cart.items.length === 0) {
      return res.status(400).json({ message: "Cart is empty" });
    }

    const total = cart.items.reduce(
      (sum, item) => sum + item.product.price * item.quantity,
      0
    );

    const order = new Order({
      user: req.user.id,
      items: cart.items,
      total,
      paymentMethod,
      shippingAddress,
      status: "Processing",
      trackingNumber: `ORD-${Date.now()}`,
    });

    await order.save();
    await Cart.findOneAndDelete({ user: req.user.id });

    res.json({ message: "Order placed successfully", order });
  } catch (err) {
    res.status(500).json({ message: "Checkout error", error: err.message });
  }
});

// My orders (tracking)
router.get("/my-orders", auth, async (req, res) => {
  try {
    const orders = await Order.find({ user: req.user.id })
      .populate("items.product")
      .sort({ createdAt: -1 });

    res.json(orders);
  } catch (err) {
    res.status(500).json({ message: "Error loading orders", error: err.message });
  }
});

export default router;
