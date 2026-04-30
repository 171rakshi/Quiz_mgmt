import express from "express";
import Attempt from "../models/Attempt.js";
import Test from "../models/Test.js";
import { protect } from "../middleware/auth.js";
import { sendResultEmail } from "../utils/mail.js";

const router = express.Router();


// ✅ SUBMIT TEST + SEND EMAIL
router.post("/submit", protect, async (req, res) => {
  try {
    const { testId, answers, startedAt } = req.body;

    if (!answers || answers.length === 0) {
      return res.status(400).json({ msg: "No answers submitted" });
    }

    const test = await Test.findById(testId);

    if (!test) {
      return res.status(404).json({ msg: "Test not found" });
    }

    let correctAnswers = 0;
    let wrongAnswers = 0;

  
    answers.forEach(ans => {
      const question = test.questions[ans.questionIndex];

      if (!question) return;

      if (ans.selectedOption === question.correctAnswer) {
        correctAnswers++;
      } else {
        wrongAnswers++;
      }
    });

    const unattempted = test.questions.length - answers.length;

    const percentage = Math.round(
      (correctAnswers / test.questions.length) * 100
    );

    const attempt = await Attempt.create({
      user: req.user.id,
      test: testId,
      answers,
      correctAnswers,
      wrongAnswers,
      unattempted,
      percentage,
      startedAt
    });

  
    await sendResultEmail(
      "rakshithasannira2003@gmail.com",
      attempt._id
    );

    res.json({ attemptId: attempt._id });

  } catch (err) {
    console.error("SUBMIT ERROR:", err);
    res.status(500).json({ msg: err.message });
  }
});



router.get("/:id", protect, async (req, res) => {
  try {
    const attempt = await Attempt.findById(req.params.id).populate("test");

    if (!attempt) {
      return res.status(404).json({ msg: "Result not found" });
    }

    const wrongAnswersList = [];

    attempt.test.questions.forEach((q, i) => {
      const ans = attempt.answers.find(a => a.questionIndex === i);

      if (!ans || ans.selectedOption !== q.correctAnswer) {
        wrongAnswersList.push({
          question: q.question,
          userAnswer:
            ans !== undefined
              ? q.options[ans.selectedOption]
              : "Not Attempted",
          correctAnswer: q.options[q.correctAnswer]
        });
      }
    });

    res.json({
      correctAnswers: attempt.correctAnswers,
      wrongAnswers: attempt.wrongAnswers,
      unattempted: attempt.unattempted ?? 0,
      percentage: attempt.percentage,
      wrongAnswersList
    });

  } catch (err) {
    console.error("GET RESULT ERROR:", err);
    res.status(500).json({ msg: err.message });
  }
});

export default router;