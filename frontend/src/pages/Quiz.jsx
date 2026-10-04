import React, { useEffect, useState } from "react";
import "./Quiz.css";

const API_URL = import.meta.env.VITE_API_URL;

export default function Quiz({ user, navigate }) {
  const [questions, setQuestions] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState({});
  const [loading, setLoading] = useState(true);
  const [finished, setFinished] = useState(false);
  const [finalScore, setFinalScore] = useState(0);

  // 30 minutes = 1800 seconds
  const [timeLeft, setTimeLeft] = useState(30 * 60);

  // =========================
  // FETCH QUESTIONS
  // =========================
  useEffect(() => {
    fetch(`${API_URL}/questions`)
      .then((res) => res.json())
      .then((data) => {
        setQuestions(data.questions || []);
        setLoading(false);
      })
      .catch((error) => {
        console.error("Questions fetch error:", error);
        setLoading(false);
      });
  }, []);

  // =========================
  // TIMER
  // =========================
  useEffect(() => {
    if (loading || finished) return;

    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          return 0;
        }

        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [loading, finished]);

  // =========================
  // AUTO SUBMIT WHEN TIMER ENDS
  // =========================
  useEffect(() => {
    if (timeLeft === 0 && !finished && questions.length > 0) {
      submitQuiz();
    }
  }, [timeLeft]);

  // =========================
  // SUBMIT QUIZ
  // =========================
  async function submitQuiz() {
    let score = 0;

    questions.forEach((question, index) => {
      if (selectedAnswers[index] === question.answer) {
        score++;
      }
    });

    const percentage = Math.round(
      (score / questions.length) * 100
    );

    try {
      const token = localStorage.getItem("token");

      const response = await fetch(`${API_URL}/quizAttempts`, {
        method: "POST",

        headers: {
          "Content-Type": "application/json",

          ...(token && {
            Authorization: `Bearer ${token}`,
          }),
        },

        body: JSON.stringify({
          userId: user?._id || user?.id || "unknown",
          quizId: "QUIZ001",
          score: score,
          totalQuestions: questions.length,
          percentage: percentage,
          attemptedAt: new Date().toISOString(),
        }),
      });

      const data = await response.json();

      console.log("Quiz attempt response:", data);
    } catch (error) {
      console.error("Quiz attempt save error:", error);
    }

    setFinalScore(score);
    setFinished(true);
  }

  // =========================
  // LOADING
  // =========================
  if (loading) {
    return (
      <div className="quiz-loading">
        <h2>Loading questions...</h2>
      </div>
    );
  }

  // =========================
  // NO QUESTIONS
  // =========================
  if (questions.length === 0) {
    return (
      <div className="quiz-loading">
        <h2>No questions found.</h2>
      </div>
    );
  }

  // =========================
  // RESULT PAGE
  // =========================
  if (finished) {
    const percentage = Math.round(
      (finalScore / questions.length) * 100
    );

    return (
      <div className="quiz-result">

        <h1>Quiz Completed 🎉</h1>

        <h2>
          Your Score: {finalScore} / {questions.length}
        </h2>

        <h3>
          Percentage: {percentage}%
        </h3>

        <button
          onClick={() => navigate("dashboard")}
        >
          Back to Dashboard
        </button>

      </div>
    );
  }

  // =========================
  // CURRENT QUESTION
  // =========================
  const currentQuestion = questions[currentIndex];

  // =========================
  // SELECT ANSWER
  // =========================
  const handleAnswer = (index) => {
    setSelectedAnswers((prev) => ({
      ...prev,
      [currentIndex]: index,
    }));
  };

  // =========================
  // NEXT
  // =========================
  const handleNext = () => {
    if (
      selectedAnswers[currentIndex] === undefined
    ) {
      return;
    }

    if (currentIndex < questions.length - 1) {
      setCurrentIndex(currentIndex + 1);
    } else {
      submitQuiz();
    }
  };

  // =========================
  // PREVIOUS
  // =========================
  const handlePrevious = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    }
  };

  // =========================
  // TIMER FORMAT
  // =========================
  const minutes = Math.floor(timeLeft / 60);

  const seconds = timeLeft % 60;

  const formattedTime =
    `${String(minutes).padStart(2, "0")}:` +
    `${String(seconds).padStart(2, "0")}`;

  // =========================
  // PROGRESS
  // =========================
  const progress =
    ((currentIndex + 1) / questions.length) * 100;

  return (
    <div className="quiz-page">

      {/* =========================
          HEADER
      ========================= */}

      <div className="quiz-header">

        <div>
          <h1>Mock Test</h1>

          <p>
            General Studies Practice Test
          </p>
        </div>

        {/* TIMER */}

        <div className="quiz-timer">
          ⏱️ {formattedTime}
        </div>

        {/* EXIT */}

        <button
          className="exit-btn"
          onClick={() => navigate("mocktest")}
        >
          Exit Test
        </button>

      </div>


      {/* =========================
          MAIN QUIZ
      ========================= */}

      <div className="quiz-layout">

        {/* =========================
            LEFT QUESTION CARD
        ========================= */}

        <div className="question-card">

          {/* QUESTION TOP */}

          <div className="question-top">

            <span>
              Question {currentIndex + 1} of{" "}
              {questions.length}
            </span>

            <span>
              {Math.round(progress)}%
            </span>

          </div>


          {/* PROGRESS BAR */}

          <div className="progress-bar">

            <div
              className="progress-fill"
              style={{
                width: `${progress}%`,
              }}
            />

          </div>


          {/* QUESTION */}

          <h2 className="question-text">
            {currentQuestion.question}
          </h2>


          {/* OPTIONS */}

          <div className="options-container">

            {currentQuestion.options.map(
              (option, index) => (

                <button
                  key={index}
                  className={
                    selectedAnswers[currentIndex] ===
                    index
                      ? "option-btn selected"
                      : "option-btn"
                  }
                  onClick={() =>
                    handleAnswer(index)
                  }
                >

                  <span className="option-number">
                    {String.fromCharCode(
                      65 + index
                    )}
                  </span>

                  <span>
                    {option}
                  </span>

                </button>

              )
            )}

          </div>


          {/* =========================
              NAVIGATION
          ========================= */}

          <div className="quiz-navigation">

            <button
              className="previous-btn"
              onClick={handlePrevious}
              disabled={currentIndex === 0}
            >
              ← Previous
            </button>


            <button
              className="next-btn"
              onClick={handleNext}
              disabled={
                selectedAnswers[currentIndex] ===
                undefined
              }
            >
              {currentIndex ===
              questions.length - 1
                ? "Submit Quiz"
                : "Next →"}
            </button>

          </div>

        </div>


        {/* =========================
            RIGHT QUESTION PALETTE
        ========================= */}

        <div className="question-palette">

          <h3>
            Question Palette
          </h3>

          <p className="palette-subtitle">
            Navigate between questions
          </p>


          {/* QUESTION NUMBERS */}

          <div className="question-grid">

            {questions.map((_, index) => {

              const answered =
                selectedAnswers[index] !==
                undefined;

              const active =
                currentIndex === index;

              return (

                <button
                  key={index}
                  className={`
                    palette-btn
                    ${active ? "active" : ""}
                    ${answered ? "answered" : ""}
                  `}
                  onClick={() =>
                    setCurrentIndex(index)
                  }
                >
                  {index + 1}
                </button>

              );
            })}

          </div>


          {/* LEGEND */}

          <div className="palette-info">

            <div>
              <span className="legend current"></span>
              Current
            </div>

            <div>
              <span className="legend answered"></span>
              Answered
            </div>

            <div>
              <span className="legend unanswered"></span>
              Not Answered
            </div>

          </div>


          {/* ANSWERED COUNT */}

          <div className="attempt-info">

            <strong>
              {
                Object.keys(
                  selectedAnswers
                ).length
              }
            </strong>

            <span>
              {" "}
              / {questions.length}
            </span>

            <p>
              Questions Answered
            </p>

          </div>

        </div>

      </div>

    </div>
  );
}