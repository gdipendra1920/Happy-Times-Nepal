const express = require("express");
const Checkout = require("../config/models/Checkout");
const Cart = require("../config/models/cart");
const Product = require("../config/models/Product");
const Order = require("../config/models/Order");
const { protect } = require("../middleware/authMiddleware");

const router = express.Router();

// @route   POST /api/checkout
// @desc    Create a new checkout session
router.post("/", protect, async (req, res) => {
  const { checkoutItems, shippingAddress, paymentMethod, totalPrice } = req.body;

  if (!checkoutItems || checkoutItems.length === 0) {
    return res.status(400).json({ message: "No items in checkout" });
  }

  try {
    // Create a new checkout document
    const checkout = await Checkout.create({
      user: req.user._id,
      checkoutItems,
      shippingAddress,
      paymentMethod,
      totalPrice,
      paymentStatus : "Pending",
      isPaid : false,
    });
    console.log(`Checkout created for user: ${req.user. _id}`);
    res.status(201).json(checkout);
  } catch (error) {
    console.error("Error Creating checkout session:",   error);
    res.status(500).json({ message: "Server Error" });
  }
});

// @route   PUT /api/checkout/:id/pay
// @desc    Update checkout to paid
router.put("/:id/pay", protect, async (req, res) => {
  const { paymentStatus, paymentId } = req.body;

  try {
    const checkout = await Checkout.findById(req.params.id);

    if (checkout) {
      checkout.isPaid = true;
      checkout.paidAt = Date.now();
      checkout.paymentStatus = paymentStatus;
      checkout.paymentId = paymentId; // Store the ID from PayPal/Stripe

      const updatedCheckout = await checkout.save();
      res.json(updatedCheckout);
    } else {
      res.status(404).json({ message: "Checkout not found" });
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server Error" });
  }
});

// @route   POST /api/checkout/:id/finalize
// @desc    Finalize checkout and clear cart
router.post("/:id/finalize", protect, async (req, res) => {
  try {
    const checkout = await Checkout.findById(req.params.id);

    if (checkout) {
      if (checkout.isPaid) {
        checkout.isFinalized = true;
        checkout.finalizedAt = Date.now();

        await checkout.save();

        // Delete the user's cart after successful checkout
        await Cart.findOneAndDelete({ user: checkout.user });

        res.json({ message: "Checkout finalized", checkout });
      } else {
        res.status(400).json({ message: "Checkout is not paid" });
      }
    } else {
      res.status(404).json({ message: "Checkout not found" });
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server Error" });
  }
});

module.exports = router;