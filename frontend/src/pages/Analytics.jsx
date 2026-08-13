import { useEffect, useState } from "react";
import "./MockTest.css";

import {
  BarChart3,
  Target,
  Clock,
  TrendingUp,
} from "lucide-react";

export default function Analytics() {
  const [attempts, setAttempts] = useState([]);
  const [loading, setLoading] = useState(true);

  // =========================
  // FETCH QUIZ ATTEMPTS
  // =========================
  useEffect(() => {
    fetch("http://localhost:5000/api/quizAttempts")
      .then((res) => res.json())
      .then((data) => {
        console.log("Analytics attempts:", data);

        if (Array.isArray(data)) {
          setAttempts(data);
        } else {
          setAttempts([]);
        }

        setLoading(false);
      })
      .catch((error) => {
        console.error("Analytics fetch error:", error);
        setAttempts([]);
        setLoading(false);
      });
  }, []);

  // =========================
  // TESTS TAKEN
  // =========================
  const testsTaken = attempts.length;

  // =========================
  // AVERAGE ACCURACY
  // =========================
  const averageAccuracy =
    testsTaken > 0
      ? Math.round(
          attempts.reduce(
            (sum, attempt) =>
              sum + Number(attempt.percentage || 0),
            0
          ) / testsTaken
        )
      : 0;

  // =========================
  // CORRECT ANSWERS
  // =========================
  const correctAnswers =
    testsTaken > 0
      ? attempts.reduce(
          (sum, attempt) =>
            sum + Number(attempt.score || 0),
          0
        )
      : 0;

  // =========================
  // TIME SPENT
  // =========================
  // Abhi QuizAttempt me time field nahi hai,
  // isliye currently 0m rakhenge.
  const timeSpent = "0m";

  // =========================
  // STATS
  // =========================
  const stats = [
    {
      title: "Tests taken",
      value: testsTaken,
      icon: <BarChart3 size={22} />,
    },
    {
      title: "Avg accuracy",
      value: `${averageAccuracy}%`,
      icon: <Target size={22} />,
    },
    {
      title: "Correct",
      value: correctAnswers,
      icon: <TrendingUp size={22} />,
    },
    {
      title: "Time spent",
      value: timeSpent,
      icon: <Clock size={22} />,
    },
  ];

  // =========================
  // STRENGTHS
  // =========================
  const strengths = [
    "General Studies",
    "English Language",
  ];

  // =========================
  // FOCUS AREAS
  // =========================
  const focusAreas = [
    "Indian Polity",
    "History",
    "Geography",
    "Economy",
    "Current Affairs",
  ];

  // =========================
  // LOADING
  // =========================
  if (loading) {
    return (
      <div className="mock-page">
        <h1>Analytics</h1>
        <p className="mock-subtitle">
          Loading analytics...
        </p>
      </div>
    );
  }

  return (
    <div className="mock-page">

      <h1>Analytics</h1>

      <p className="mock-subtitle">
        Track your preparation progress.
      </p>

      {/* =========================
          STATS
      ========================= */}
      <div className="stats-grid">

        {stats.map((item, index) => (
          <div
            className="stat-card"
            key={index}
          >

            <div className="stat-icon">
              {item.icon}
            </div>

            <div className="stat-value">
              {item.value}
            </div>

            <div className="stat-label">
              {item.title}
            </div>

          </div>
        ))}

      </div>

      {/* =========================
          BOTTOM SECTION
      ========================= */}
      <div className="dashboard-bottom">

        {/* ACCURACY TREND */}
        <div className="dashboard-card">

          <div className="card-header">
            <h3 className="card-title">
              Accuracy Trend
            </h3>
          </div>

          {attempts.length === 0 ? (
            <div
              style={{
                height: "220px",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                color: "#666",
              }}
            >
              No quiz attempts yet.
            </div>
          ) : (
            <div
              style={{
                minHeight: "220px",
                padding: "20px",
              }}
            >

              {attempts.map((attempt, index) => (
                <div
                  key={attempt._id || index}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "15px",
                    marginBottom: "15px",
                  }}
                >

                  <span
                    style={{
                      width: "70px",
                      fontWeight: "600",
                    }}
                  >
                    Test {index + 1}
                  </span>

                  <div
                    style={{
                      flex: 1,
                      height: "12px",
                      background: "#e5e7eb",
                      borderRadius: "10px",
                      overflow: "hidden",
                    }}
                  >
                    <div
                      style={{
                        width: `${Number(
                          attempt.percentage || 0
                        )}%`,
                        height: "100%",
                        background: "#2563EB",
                        borderRadius: "10px",
                      }}
                    />
                  </div>

                  <span
                    style={{
                      width: "50px",
                      fontWeight: "600",
                    }}
                  >
                    {Number(
                      attempt.percentage || 0
                    )}
                    %
                  </span>

                </div>
              ))}

            </div>
          )}

        </div>

        {/* =========================
            STRENGTHS + FOCUS
        ========================= */}
        <div className="dashboard-card">

          <div className="card-header">
            <h3 className="card-title">
              Strengths
            </h3>
          </div>

          {strengths.map((item, index) => (
            <div
              key={index}
              className="test-item"
              style={{
                marginBottom: "10px",
              }}
            >
              ✅ {item}
            </div>
          ))}

          <br />

          <div className="card-header">
            <h3 className="card-title">
              Focus Areas
            </h3>
          </div>

          {focusAreas.map((item, index) => (
            <div
              key={index}
              className="test-item"
              style={{
                marginBottom: "10px",
              }}
            >
              ⚠️ {item}
              {/* =========================
    RECENT QUIZ ATTEMPTS
========================= */}

<div
  className="dashboard-card"
  style={{ marginTop: "20px" }}
>
  <div className="card-header">
    <h3 className="card-title">
      Recent Quiz Attempts
    </h3>
  </div>

  {attempts.length === 0 ? (
    <p>No quiz attempts yet.</p>
  ) : (
    [...attempts]
      .reverse()
      .slice(0, 5)
      .map((attempt, index) => (
        <div
          key={attempt._id || index}
          className="test-item"
          style={{
            marginBottom: "10px",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <div>
            <strong>
              {attempt.quizId || "Quiz"}
            </strong>

            <div
              style={{
                fontSize: "13px",
                color: "#666",
                marginTop: "4px",
              }}
            >
              {attempt.attemptedAt
                ? new Date(
                    attempt.attemptedAt
                  ).toLocaleDateString()
                : "Date unavailable"}
            </div>
          </div>

          <div style={{ textAlign: "right" }}>
            <strong>
              {attempt.score}/{attempt.totalQuestions}
            </strong>

            <div
              style={{
                fontSize: "13px",
                color: "#2563EB",
                marginTop: "4px",
              }}
            >
              {attempt.percentage}%
            </div>
          </div>
        </div>
      ))
  )}
</div>
            </div>
          ))}

        </div>

      </div>

    </div>
  );
}