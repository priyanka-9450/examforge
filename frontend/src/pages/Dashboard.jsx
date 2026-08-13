import { useState, useEffect } from "react";
import MockTest from "./MockTest";
import Analytics from "./Analytics";
import AITutor from "./AITutor";
import Quiz from "./Quiz";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";

export default function Dashboard({ user, onSignOut }) {
  const [page, setPage] = useState("dashboard");

  // Quiz attempts
  const [attempts, setAttempts] = useState([]);

  // Leaderboard
  const [leaderboard, setLeaderboard] = useState([]);

  // =========================
  // GET QUIZ ATTEMPTS
  // =========================
  useEffect(() => {
    fetch("http://localhost:5000/api/quizAttempts")
      .then((res) => res.json())
      .then((data) => {
        console.log("Quiz attempts:", data);

        if (Array.isArray(data)) {
          setAttempts(data);
        } else {
          setAttempts([]);
        }
      })
      .catch((error) => {
        console.error("Quiz attempts fetch error:", error);
        setAttempts([]);
      });
  }, []);

  // =========================
  // GET LEADERBOARD
  // =========================
  useEffect(() => {
    fetch("http://localhost:5000/api/quizAttempts/leaderboard")
      .then((res) => {
        if (!res.ok) {
          throw new Error("Leaderboard API not available");
        }

        return res.json();
      })
      .then((data) => {
        console.log("Leaderboard:", data);

        if (Array.isArray(data)) {
          setLeaderboard(data);
        } else {
          setLeaderboard([]);
        }
      })
      .catch((error) => {
        console.error("Leaderboard fetch error:", error);

        // API na mile to blank page nahi hoga
        setLeaderboard([]);
      });
  }, []);

  // =========================
  // TESTS TAKEN
  // =========================
  const testsTaken = attempts.length;

  // =========================
  // AVERAGE SCORE
  // =========================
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

  // =========================
  // CURRENT USER ID
  // =========================
  const myUserId = String(
    user?._id || user?.id || ""
  );

  // =========================
  // LEADERBOARD RANK
  // =========================
  const myRank =
    leaderboard.length > 0
      ? leaderboard.findIndex(
          (item) =>
            String(item._id || item.userId) === myUserId
        ) + 1
      : 0;

  // =========================
  // DAY STREAK
  // =========================
  const calculateStreak = () => {
    if (attempts.length === 0) {
      return 0;
    }

    const dates = [
      ...new Set(
        attempts
          .filter((attempt) => attempt.attemptedAt)
          .map((attempt) =>
            new Date(attempt.attemptedAt).toDateString()
          )
      ),
    ];

    const today = new Date();

    let streak = 0;

    for (let i = 0; ; i++) {
      const date = new Date(today);

      date.setDate(today.getDate() - i);

      if (dates.includes(date.toDateString())) {
        streak++;
      } else {
        break;
      }
    }

    return streak;
  };

  const dayStreak = calculateStreak();

  // =========================
  // RENDER
  // =========================
  return (
    <div className="dashboard-layout">

      {/* =========================
          SIDEBAR
      ========================= */}
      <div className="sidebar">

        <div className="sidebar-logo">
          <h2>ExamForge</h2>
        </div>

        <div className="sidebar-nav">

          {/* Dashboard */}
          <button
            className={
              page === "dashboard"
                ? "sidebar-btn sidebar-btn-active"
                : "sidebar-btn"
            }
            onClick={() => setPage("dashboard")}
          >
            Dashboard
          </button>

          {/* Mock Test */}
          <button
            className={
              page === "mocktest"
                ? "sidebar-btn sidebar-btn-active"
                : "sidebar-btn"
            }
            onClick={() => setPage("mocktest")}
          >
            Mock Test
          </button>

          {/* Analytics */}
          <button
            className={
              page === "analytics"
                ? "sidebar-btn sidebar-btn-active"
                : "sidebar-btn"
            }
            onClick={() => setPage("analytics")}
          >
            Analytics
          </button>

          {/* AI Tutor */}
          <button
            className={
              page === "aitutor"
                ? "sidebar-btn sidebar-btn-active"
                : "sidebar-btn"
            }
            onClick={() => setPage("aitutor")}
          >
            AI Tutor
          </button>

        </div>

        {/* Sign Out */}
        <button
          className="sidebar-signout"
          onClick={onSignOut}
        >
          Sign Out
        </button>

      </div>

      {/* =========================
          MAIN CONTENT
      ========================= */}
      <div className="dashboard-main">

        {/* =========================
            DASHBOARD PAGE
        ========================= */}
        {page === "dashboard" && (
          <>
            <h1 className="dashboard-greeting">
              Welcome {user?.name || "Student"} 👋
            </h1>

            <p className="dashboard-subtext">
              Ready for today's practice?
            </p>

            {/* =========================
                STATS
            ========================= */}
            <div className="stats-grid">

              {/* Tests Taken */}
              <div className="stat-card">
                <h2>{testsTaken}</h2>
                <p>Tests Taken</p>
              </div>

              {/* Average Score */}
              <div className="stat-card">
                <h2>{averageScore}%</h2>
                <p>Average Score</p>
              </div>

              {/* Leaderboard Rank */}
              <div className="stat-card">
                <h2>
                  {myRank > 0
                    ? `#${myRank}`
                    : "N/A"}
                </h2>

                <p>Leaderboard Rank</p>
              </div>

              {/* Day Streak */}
              <div className="stat-card">
                <h2>{dayStreak}</h2>
                <p>Day Streak</p>
              </div>

            </div>

            {/* =========================
                RECOMMENDED TESTS
            ========================= */}
            <div className="dashboard-card">

              <h2>Recommended Tests</h2>

              {/* UPSC */}
              <div
                className="test-item"
                onClick={() => setPage("mocktest")}
              >
                <span>
                  UPSC GS Prelims Mini Mock
                </span>

                <ArrowForwardIcon
                  style={{ color: "#2563EB" }}
                />
              </div>

              {/* Reasoning */}
              <div
                className="test-item"
                onClick={() => setPage("mocktest")}
              >
                <span>
                  Reasoning Sprint
                </span>

                <ArrowForwardIcon
                  style={{ color: "#2563EB" }}
                />
              </div>

              {/* SSC */}
              <div
                className="test-item"
                onClick={() => setPage("mocktest")}
              >
                <span>
                  SSC CGL Full Mock 1
                </span>

                <ArrowForwardIcon
                  style={{ color: "#2563EB" }}
                />
              </div>

            </div>
          </>
        )}

        {/* =========================
            MOCK TEST PAGE
        ========================= */}
        {page === "mocktest" && (
          <MockTest
            user={user}
            navigate={setPage}
          />
        )}

        {/* =========================
            QUIZ PAGE
        ========================= */}
        {page === "quiz" && (
          <Quiz
            user={user}
            navigate={setPage}
          />
        )}

        {/* =========================
            ANALYTICS PAGE
        ========================= */}
        {page === "analytics" && (
          <Analytics />
        )}

        {/* =========================
            AI TUTOR PAGE
        ========================= */}
        {page === "aitutor" && (
          <AITutor />
        )}

      </div>
    </div>
  );
}