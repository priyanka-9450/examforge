const mongoose = require("mongoose");

const quizAttemptsSchema = new mongoose.Schema({
  userId: {
    type: String,
    required: true
  },

  quizId: {
    type: String,
    required: true
  },

  score: {
    type: Number,
    required: true
  },

  totalQuestions: {
    type: Number,
    required: true
  },

  percentage: {
    type: Number,
    required: true
  },

  attemptedAt: {
    type: String,
    required: true
  },
  timeSpent: {
  type: Number,
  required: true
}
});

module.exports = mongoose.model("QuizAttempts", quizAttemptsSchema);