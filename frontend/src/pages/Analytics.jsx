import "./MockTest.css";
import{
    BarChart3,
    Target,
    Clock,
    TrendingUp,
}from "lucide-react";

export default function Analytics() {

  const stats = [
    {
      title: "Tests taken",
      value: "3",
      icon: <BarChart3 size={22} />,
    },
    {
      title: "Avg accuracy",
      value: "82%",
      icon: <Target size={22} />,
    },
    {
      title: "Correct",
      value: "248",
      icon: <TrendingUp size={22} />,
    },
    {
      title: "Time spent",
      value: "63m",
      icon: <Clock size={22} />,
    },
  ];

  const strengths = [
    "General Studies",
    "English Language",
  ];

  const focusAreas = [
    "Indian Polity",
    "History",
    "Geography",
    "Economy",
    "Current Affairs",
  ];
  return (
    <div className="mock-page">

      <h1>Analytics</h1>

      <p className="mock-subtitle">
        Track your preparation progress.
      </p>

      <div className="stats-grid">

        {stats.map((item, index) => (

          <div className="stat-card" key={index}>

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

      <div className="dashboard-bottom">

        <div className="dashboard-card">

          <div className="card-header">
            <h3 className="card-title">
              Accuracy Trend
            </h3>
          </div>

          <div
            style={{
              height: "220px",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              color: "#666",
            }}
          >
            📈 Accuracy Chart
          </div>

        </div>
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
              style={{ marginBottom: "10px" }}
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
              style={{ marginBottom: "10px" }}
            >
              ⚠️ {item}
            </div>
          ))}

        </div>

      </div>
      </div>
  );
}