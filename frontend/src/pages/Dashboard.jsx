import React, { useEffect, useState } from "react";
import "./Dashboard.css";

const API_URL = import.meta.env.VITE_API_URL;

export default function Dashboard({ user, navigate }) {
  const [attempts, setAttempts] = useState([]);
  const [loading, setLoading] = useState(true);

  const tests = [
    {
      title: "UPSC GS Prelims Mini Mock",
      exam: "SSC",
      questions: 14,
      duration: "30 min",
    },
    {
      title: "Reasoning Sprint",
      exam: "SSC",
      questions: 8,
      duration: "15 min",
    },
    {
      title: "Quantitative Aptitude Practice",
      exam: "SSC",
      questions: 10,
      duration: "20 min",
    },
    {
      title: "SSC CGL Full Mock 1",
      exam: "SSC",
      questions: 32,
      duration: "60 min",
    },
  ];

  useEffect(() => {
    const fetchAttempts = async () => {
      try {
        const token = localStorage.getItem("token");

        const response = await fetch(`${API_URL}/quizAttempts`, {
          headers: {
            ...(token && {
              Authorization: `Bearer ${token}`,
            }),
          },
        });

        if (!response.ok) {
          throw new Error("Failed to fetch attempts");
        }

        const data = await response.json();

        const attemptsData =
          Array.isArray(data)
            ? data
            : data.attempts || data.quizAttempts || [];

        setAttempts(attemptsData);
      } catch (error) {
        console.error("Dashboard attempts error:", error);
        setAttempts([]);
      } finally {
        setLoading(false);
      }
    };

    fetchAttempts();
  }, []);

  // -----------------------------
  // Calculate statistics
  // -----------------------------

  const testsTaken = attempts.length;

  const averageScore =
    testsTaken > 0
      ? Math.round(
          attempts.reduce(
            (sum, attempt) =>
              sum + Number(attempt.percentage || 0),
            0
          ) / testsTaken
        )
      : 0;

  const bestScore =
    testsTaken > 0
      ? Math.max(
          ...attempts.map((attempt) =>
            Number(attempt.percentage || 0)
          )
        )
      : 0;

  const dayStreak = calculateStreak(attempts);

  const recentResults = attempts.slice(0, 4);

  function calculateStreak(data) {
    if (!data.length) return 0;

    const dates = data
      .map((item) => {
        const date = item.attemptedAt || item.createdAt;

        if (!date) return null;

        return new Date(date).toISOString().split("T")[0];
      })
      .filter(Boolean);

    const uniqueDates = [...new Set(dates)].sort().reverse();

    if (uniqueDates.length === 0) return 0;

    let streak = 1;

    for (let i = 0; i < uniqueDates.length - 1; i++) {
      const current = new Date(uniqueDates[i]);
      const previous = new Date(uniqueDates[i + 1]);

      const difference =
        (current - previous) / (1000 * 60 * 60 * 24);

      if (difference === 1) {
        streak++;
      } else {
        break;
      }
    }

    return streak;
  }

  const formatDate = (date) => {
    if (!date) return "";

    return new Date(date).toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
    });
  };

  return (
    <div className="dashboard-layout">

      {/* ================= SIDEBAR ================= */}

      <aside className="dashboard-sidebar">

        <div className="sidebar-logo">
          <div className="logo-icon">📚</div>
          <h2>ExamForge</h2>
        </div>

        <nav className="sidebar-menu">

          <button
            className="sidebar-item active"
            onClick={() => navigate("dashboard")}
          >
            <span>▦</span>
            Dashboard
          </button>

          <button
            className="sidebar-item"
            onClick={() => navigate("mocktest")}
          >
            <span>▤</span>
            Mock Test
          </button>

          <button
            className="sidebar-item"
            onClick={() => navigate("analytics")}
          >
            <span>▥</span>
            Analytics
          </button>

          <button
            className="sidebar-item"
            onClick={() => navigate("aitutor")}
          >
            <span>✦</span>
            AI Tutor
          </button>

        </nav>

        <button
          className="sidebar-signout"
          onClick={() => {
            localStorage.removeItem("token");
            navigate("login");
          }}
        >
          ↪ Sign Out
        </button>

      </aside>

      {/* ================= MAIN ================= */}

      <main className="dashboard-main">

        {/* Header */}

        <div className="dashboard-header">

          <h1>
            Welcome {user?.name || user?.username || "Student"} 👋
          </h1>

          <p>
            Ready for today's practice?
          </p>

        </div>

        {/* ================= STATS ================= */}

        <div className="dashboard-stats">

          <div className="dashboard-stat-card">

            <div className="stat-icon">
              📋
            </div>

            <div>
              <h2>
                {loading ? "..." : testsTaken}
              </h2>

              <p>Tests Taken</p>
            </div>

          </div>

          <div className="dashboard-stat-card">

            <div className="stat-icon">
              🎯
            </div>

            <div>
              <h2>
                {loading ? "..." : `${averageScore}%`}
              </h2>

              <p>Average Score</p>
            </div>

          </div>

          <div className="dashboard-stat-card">

            <div className="stat-icon">
              🏆
            </div>

            <div>
              <h2>
                {loading ? "..." : `#${bestScore}`}
              </h2>

              <p>Best Score</p>
            </div>

          </div>

          <div className="dashboard-stat-card">

            <div className="stat-icon">
              🔥
            </div>

            <div>
              <h2>
                {loading ? "..." : dayStreak}
              </h2>

              <p>Day Streak</p>
            </div>

          </div>

        </div>

        {/* ================= CONTENT ================= */}

        <div className="dashboard-content">

          {/* Recommended Tests */}

          <section className="recommended-card">

            <div className="section-header">

              <h2>Recommended Tests</h2>

              <button
                onClick={() => navigate("mocktest")}
                className="view-all-btn"
              >
                View all →
              </button>

            </div>

            <div className="recommended-list">

              {tests.map((test, index) => (

                <button
                  key={index}
                  className="recommended-test"
                  onClick={() => navigate("mocktest")}
                >

                  <div>

                    <h3>{test.title}</h3>

                    <p>
                      {test.exam} • {test.questions} Q •{" "}
                      {test.duration}
                    </p>

                  </div>

                  <span className="arrow">
                    →
                  </span>

                </button>

              ))}

            </div>

          </section>

          {/* Recent Results */}

          <section className="recent-card">

            <div className="section-header">

              <h2>Recent Results</h2>

              <button
                onClick={() => navigate("analytics")}
                className="view-all-btn"
              >
                View all →
              </button>

            </div>

            {loading ? (

              <div className="empty-result">
                Loading results...
              </div>

            ) : recentResults.length === 0 ? (

              <div className="empty-result">
                <h3>No test results yet</h3>
                <p>
                  Complete a mock test to see your results here.
                </p>

                <button
                  onClick={() => navigate("mocktest")}
                >
                  Start a Test
                </button>
              </div>

            ) : (

              <div className="results-list">

                {recentResults.map((attempt, index) => (

                  <div
                    className="result-item"
                    key={attempt._id || index}
                  >

                    <div>

                      <h3>
                        Score {attempt.score || 0}/
                        {attempt.totalQuestions || 0}
                      </h3>

                      <p>
                        {formatDate(
                          attempt.attemptedAt ||
                          attempt.createdAt
                        )}
                      </p>

                    </div>

                    <strong>
                      {attempt.percentage || 0}% acc
                    </strong>

                  </div>

                ))}

              </div>

            )}

          </section>

        </div>

      </main>

    </div>
  );
}