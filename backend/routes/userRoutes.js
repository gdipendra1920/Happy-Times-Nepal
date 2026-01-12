const express = require("express");
const jwt = require("jsonwebtoken");
const User = require("../config/models/User");
const { protect } = require("../middleware/authMiddleware");

const router = express.Router();

/* ---------------- JWT Helper ---------------- */
const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: "30d",
  });
};

/* =====================================================
   @route   POST /api/users/register
   @desc    Register new user
===================================================== */
router.post("/register", async (req, res) => {
  const { name, email, password } = req.body;

  try {
    // Check if user exists
    const userExists = await User.findOne({ email });
    if (userExists) {
      return res.status(400).json({ message: "User already exists" });
    }

    // Create user
    const user = await User.create({
      name,
      email,
      password,
    });

    if (!user) {
      return res.status(400).json({ message: "Invalid user data" });
    }

    // Respond
    res.status(201).json({
      _id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
      token: generateToken(user._id),
    });
  } catch (error) {
    console.error("Register Error:", error);
    res.status(500).json({ message: "Server error" });
  }
});

/* =====================================================
   @route   POST /api/users/login
   @desc    Login user
===================================================== */
router.post("/login", async (req, res) => {
  const { email, password } = req.body;

  try {
    const user = await User.findOne({ email }).select("+password");

    if (!user || !(await user.matchPassword(password))) {
      return res.status(401).json({ message: "Invalid email or password" });
    }

    res.json({
      _id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
      token: generateToken(user._id),
    });
  } catch (error) {
    console.error("Login Error:", error);
    res.status(500).json({ message: "Server error" });
  }
});

/* =====================================================
   @route   GET /api/users/profile
   @desc    Get logged-in user profile (Protected)
===================================================== */
router.get("/profile", protect, async (req, res) => {
  res.json(req.user);
});

module.exports = router;
