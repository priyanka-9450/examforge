import { useState } from "react";
import MockTest from "./MockTest";
import Analytics from "./Analytics";
import AITutor from "./AITutor";

export default function Dashboard({ user, onSignOut }) {
  const [page, setPage] = useState("dashboard");

  return (
    <div className="dashboard-layout">

      {/* Sidebar */}
      <div className="sidebar">

        <div className="sidebar-logo">
          <h2>ExamForge</h2>
        </div>

        <div className="sidebar-nav">

          <button
            className={page === "dashboard" ? "sidebar-btn sidebar-btn-active" : "sidebar-btn"}
            onClick={() => setPage("dashboard")}
          >
            Dashboard
          </button>

          <button
            className={page === "mocktest" ? "sidebar-btn sidebar-btn-active" : "sidebar-btn"}
            onClick={() => setPage("mocktest")}
          >
            Mock Test
          </button>

          <button
            className={page === "analytics" ? "sidebar-btn sidebar-btn-active" : "sidebar-btn"}
            onClick={() => setPage("analytics")}
          >
            Analytics
          </button>

          <button
            className={page === "aitutor" ? "sidebar-btn sidebar-btn-active" : "sidebar-btn"}
            onClick={() => setPage("aitutor")}
          >
            AI Tutor
          </button>

        </div>

        <button className="sidebar-signout" onClick={onSignOut}>
          Sign Out
        </button>

      </div>

      {/* Main */}
      <div className="dashboard-main">
        {page === "dashboard" && (
  <>

    <h1 className="dashboard-greeting">
      Welcome {user?.name || "Student"} 👋
    </h1>

    <p className="dashboard-subtext">
      Ready for today's practice?
    </p>

    <div className="stats-grid">

      <div className="stat-card">
        <h2>25</h2>
        <p>Tests Taken</p>
      </div>

      <div className="stat-card">
        <h2>85%</h2>
        <p>Average Score</p>
      </div>

      <div className="stat-card">
        <h2>#12</h2>
        <p>Leaderboard Rank</p>
      </div>

      <div className="stat-card">
        <h2>7</h2>
        <p>Day Streak</p>
      </div>

    </div>

    <div className="dashboard-card">
      <h2>Recommended Tests</h2>

      <div className="test-item">
        <span>UPSC GS Prelims Mini Mock</span>
        <button>Start</button>
      </div>

      <div className="test-item">
        <span>Reasoning Sprint</span>
        <button>Start</button>
      </div>

      <div className="test-item">
        <span>SSC CGL Full Mock 1</span>
        <button>Start</button>
      </div>

    </div>

  </>
)}
{page === "mocktest" && <MockTest />}

{page === "analytics" && <Analytics />}

{page === "aitutor" && <AITutor />}
</div>
    </div>
  );
}
      