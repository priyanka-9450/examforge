const Question = require("../models/question");

const getQuestions = async (req, res) => {
  try {
    const questions = await Question.find();

    res.json({
      success: true,
      questions
    });
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

module.exports = {
  getQuestions
};