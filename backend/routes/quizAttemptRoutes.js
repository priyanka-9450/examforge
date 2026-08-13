const express = require("express");
const router = express.Router();

const QuizAttempt = require("../models/QuizAttempts");
// Leaderboard
router.get("/leaderboard", async (req, res) => {
  try {
    const leaderboard = await QuizAttempt.aggregate([
      {
        $group: {
          _id: "$userId",
          averageScore: { $avg: "$percentage" }
        }
      },
      {
        $sort: { averageScore: -1 }
      }
    ]);

    res.json(leaderboard);
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});
router.get("/test", (req, res) => {
  res.json({
    success: true,
    message: "Quiz Attempts route is working"
  });
});

// Get all quiz attempts
router.get("/", async (req, res) => {
  try {
    const attempts = await QuizAttempt.find().sort({ _id: -1 });
    res.json(attempts);
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
});

// Save quiz attempt
router.post("/", async (req, res) => {
  try {
    const {
      userId,
      quizId,
      score,
      totalQuestions,
      percentage,
      attemptedAt,
      timeSpent,
    } = req.body;

    const attempt = new QuizAttempt({
      userId,
      quizId,
      score,
      totalQuestions,
      percentage,
      attemptedAt,
      timeSpent,
    });

    const savedAttempt = await attempt.save();

    res.status(201).json({
      success: true,
      message: "Quiz attempt saved successfully",
      attempt: savedAttempt,
    });
  } catch (error) {
    console.error("Quiz attempt save error:", error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
});

module.exports = router;