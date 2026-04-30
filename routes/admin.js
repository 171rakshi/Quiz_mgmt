import express from "express";
import Test from "../models/Test.js";
import User from "../models/User.js";
import Attempt from "../models/Attempt.js";
import { protect, admin } from "../middleware/auth.js";

const router = express.Router();

router.get("/dashboard", protect, admin, async (req, res) => {
  try {
    const totalTests = await Test.countDocuments();
    const totalUsers = await User.countDocuments();
    const totalAttempts = await Attempt.countDocuments();

    const recentAttempts = await Attempt.find()
      .populate("user", "name email")
      .populate("test", "title")
      .sort({ createdAt: -1 })
      .limit(5);

    res.json({
      totalTests,
      totalUsers,
      totalAttempts,
      recentAttempts
    });

  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
});

export default router;