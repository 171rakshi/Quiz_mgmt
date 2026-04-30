import express from "express";
import Test from "../models/Test.js";
import Attempt from "../models/Attempt.js";
import { protect, admin } from "../middleware/auth.js";

const router = express.Router();



router.post("/", protect, admin, async (req, res) => {
  try {
    const { title, duration, questions } = req.body;

    if (!title || !duration || !questions || questions.length === 0) {
      return res.status(400).json({ msg: "All fields required" });
    }

    const test = await Test.create({
      title,
      duration,
      questions,
      createdBy: req.user.id
    });

    res.status(201).json({
      msg: "Test created successfully",
      test
    });

  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
});


router.get("/", protect, async (req, res) => {
  try {
    const tests = await Test.find().sort({ createdAt: -1 });

    const attempts = await Attempt.find({ user: req.user.id });

    const safeTests = tests.map(test => {
      const attempt = attempts.find(
        a => a.test.toString() === test._id.toString()
      );

      return {
        _id: test._id,
        title: test.title,
        duration: test.duration,
        questionCount: test.questions.length,
        attempted: !!attempt,
        attemptId: attempt?._id || null
      };
    });

    res.json(safeTests);

  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
});



router.get("/:id", protect, async (req, res) => {
  try {
    const test = await Test.findById(req.params.id);

    if (!test) {
      return res.status(404).json({ msg: "Test not found" });
    }

    const safeTest = {
      _id: test._id,
      title: test.title,
      duration: test.duration,
      questions: test.questions.map(q => ({
        question: q.question,
        options: q.options
      }))
    };

    res.json(safeTest);

  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
});


router.get("/admin/:id", protect, admin, async (req, res) => {
  try {
    const test = await Test.findById(req.params.id);

    if (!test) {
      return res.status(404).json({ msg: "Test not found" });
    }

    res.json(test); 

  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
});



router.put("/:id", protect, admin, async (req, res) => {
  try {
    const { title, duration, questions } = req.body;

    const updatedTest = await Test.findByIdAndUpdate(
      req.params.id,
      { title, duration, questions },
      { new: true }
    );

    res.json(updatedTest);

  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
});



router.delete("/:id", protect, admin, async (req, res) => {
  try {
    await Test.findByIdAndDelete(req.params.id);

    res.json({ msg: "Test deleted successfully" });

  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
});


export default router;