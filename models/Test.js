import mongoose from "mongoose";

export default mongoose.model("Test", new mongoose.Schema({
  title: String,
  duration: Number,
  questions: [
    {
      question: String,
      options: [String],
      correctAnswer: Number
    }
  ],
  createdBy: { type: mongoose.Schema.Types.ObjectId, ref: "User" }
}, { timestamps: true }));