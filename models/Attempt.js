import mongoose from "mongoose";

export default mongoose.model("Attempt", new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  test: { type: mongoose.Schema.Types.ObjectId, ref: "Test" },

  answers: [{ questionIndex: Number, selectedOption: Number }],

  score: Number,
  correctAnswers: Number,
  wrongAnswers: Number,
  percentage: Number,

  startedAt: Date,
  submittedAt: Date
}, { timestamps: true }));