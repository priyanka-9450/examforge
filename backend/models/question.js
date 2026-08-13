const mongoose = require("mongoose");

const questionSchema = new mongoose.Schema({
  question: {
    type: String,
    required: true
  },
  options: {
    type: [String],
    required: true
  },
  answer: {
    type: Number,
    required: true
  },
  category: {
    type: String,
    default: "General"
  },
  quizId: {
  type: String,
  required: true
},
  difficulty: {
    type: String,
    enum: ["Easy", "Medium", "Hard"],
    default: "Easy"
  }
}, {
  timestamps: true
});

module.exports = mongoose.model("Question", questionSchema);