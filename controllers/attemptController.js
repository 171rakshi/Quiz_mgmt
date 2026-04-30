import Attempt from "../models/Attempt.js";
import Test from "../models/Test.js";

export const submitTest = async (req, res) => {
  try {
    const { testId, answers = [], startedAt } = req.body;

    // 🔍 Validate test
    const test = await Test.findById(testId);
    if (!test) {
      return res.status(404).json({ msg: "Test not found" });
    }

    // 🔥 Prevent re-attempt
    const existing = await Attempt.findOne({
      user: req.user.id,
      test: testId
    });

    if (existing && existing.submittedAt) {
      return res.status(400).json({ msg: "Already attempted" });
    }

    // ✅ Initialize
    let correct = 0;
    const wrongAnswersList = [];

    // ✅ Evaluate answers
    test.questions.forEach((q, i) => {
      const userAns = answers.find(a => a.questionIndex === i);

      if (userAns && userAns.selectedOption === q.correctAnswer) {
        correct++;
      } else {
        wrongAnswersList.push({
          question: q.question,

          userAnswer:
            userAns !== undefined
              ? q.options[userAns.selectedOption]
              : "Not Attempted",

          correctAnswer: q.options[q.correctAnswer]
        });
      }
    });

    const totalQuestions = test.questions.length;
    const wrong = totalQuestions - correct;
    const percentage = (correct / totalQuestions) * 100;

    // ✅ Save attempt
    const attempt = await Attempt.create({
      user: req.user.id,
      test: testId,
      answers,
      correctAnswers: correct,
      wrongAnswers: wrong,
      percentage,
      score: correct,
      startedAt,
      submittedAt: new Date()
    });

    // ✅ Response for frontend
    res.json({
      attemptId:attempt._id,
      correctAnswers: correct,
      wrongAnswers: wrong,
      percentage,
      wrongAnswersList
    });

  } catch (err) {
    console.error("Submit Error:", err);
    res.status(500).json({ msg: "Server Error" });
  }
};