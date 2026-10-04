import React, { useEffect, useState } from "react";
import "./Analytics.css";

const API_URL = import.meta.env.VITE_API_URL;

export default function Analytics({ user }) {
  const [attempts, setAttempts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAttempts();
  }, []);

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

      const data = await response.json();

      let result = [];

      if (Array.isArray(data)) {
        result = data;
      } else if (Array.isArray(data.quizAttempts)) {
        result = data.quizAttempts;
      } else if (Array.isArray(data.attempts)) {
        result = data.attempts;
      }

      // Sirf current user ke attempts
      const userId = user?._id || user?.id;

      if (userId) {
        result = result.filter(
          (item) =>
            item.userId === userId ||
            item.userId?._id === userId ||
            item.user?._id === userId
        );
      }

      setAttempts(result);
    } catch (error) {
      console.error("Analytics fetch error:", error);
      setAttempts([]);
    } finally {
      setLoading(false);
    }
  };

  /* =========================
     CALCULATIONS
  ========================= */

  const testsTaken = attempts.length;

  const totalCorrect = attempts.reduce(
    (sum, item) => sum + Number(item.score || 0),
    0
  );

  const totalQuestions = attempts.reduce(
    (sum, item) =>
      sum + Number(item.totalQuestions || item.questions || 0),
    0
  );

  const avgAccuracy =
    testsTaken > 0
      ? Math.round(
          attempts.reduce(
            (sum, item) =>
              sum +
              Number(
                item.percentage ??
                  item.accuracy ??
                  (
                    (Number(item.score || 0) /
                      Number(
                        item.totalQuestions ||
                          item.questions ||
                          1
                      )) *
                    100
                  )
              ),
            0
          ) / testsTaken
        )
      : 0;

  const totalTime = attempts.reduce(
    (sum, item) =>
      sum +
      Number(
        item.timeSpent ||
          item.duration ||
          item.timeTaken ||
          0
      ),
    0
  );

  const timeInMinutes = Math.round(totalTime / 60);

  /* =========================
     TREND DATA
  ========================= */

  const trendData = attempts.map((item, index) => ({
    label: `Test ${index + 1}`,
    value: Math.round(
      Number(
        item.percentage ??
          item.accuracy ??
          (
            (Number(item.score || 0) /
              Number(
                item.totalQuestions ||
                  item.questions ||
                  1
              )) *
            100
          )
      )
    ),
  }));

  /* =========================
     SUBJECT DATA
  ========================= */

  const subjectMap = {};

  attempts.forEach((item) => {
    const subject =
      item.subject ||
      item.category ||
      item.exam ||
      "General Studies";

    const percentage = Number(
      item.percentage ??
        item.accuracy ??
        (
          (Number(item.score || 0) /
            Number(
              item.totalQuestions ||
                item.questions ||
                1
            )) *
          100
        )
    );

    if (!subjectMap[subject]) {
      subjectMap[subject] = {
        total: 0,
        count: 0,
      };
    }

    subjectMap[subject].total += percentage;
    subjectMap[subject].count++;
  });

  const subjectData = Object.entries(subjectMap).map(
    ([subject, data]) => ({
      subject,
      value: Math.round(data.total / data.count),
    })
  );

  /* =========================
     STRENGTHS
  ========================= */

  const strengths = [...subjectData]
    .sort((a, b) => b.value - a.value)
    .slice(0, 3);

  /* =========================
     FOCUS AREAS
  ========================= */

  const focusAreas = [...subjectData]
    .sort((a, b) => a.value - b.value)
    .slice(0, 5);

  if (loading) {
    return (
      <div className="analytics-page">
        <div className="analytics-loading">
          Loading analytics...
        </div>
      </div>
    );
  }

  return (
    <div className="analytics-page">

      {/* HEADER */}

      <div className="analytics-header">
        <h1>Analytics</h1>

        <p>
          Your performance trends and focus areas.
        </p>
      </div>

      {/* ================= STATS ================= */}

      <div className="stats-grid">

        <div className="stat-card">
          <h2>{testsTaken}</h2>
          <p>Tests taken</p>
        </div>

        <div className="stat-card">
          <h2>{avgAccuracy}%</h2>
          <p>Avg accuracy</p>
        </div>

        <div className="stat-card">
          <h2>{totalCorrect}</h2>
          <p>Correct</p>
        </div>

        <div className="stat-card">
          <h2>{timeInMinutes}m</h2>
          <p>Time spent</p>
        </div>

      </div>

      {/* ================= CHARTS ================= */}

      <div className="charts-grid">

        {/* ACCURACY TREND */}

        <div className="chart-card">

          <h3>Accuracy trend</h3>

          <div className="line-chart">

            <div className="line-y-axis">
              <span>100</span>
              <span>75</span>
              <span>50</span>
              <span>25</span>
              <span>0</span>
            </div>

            <div className="line-main">

              <div className="horizontal-line line100"></div>
              <div className="horizontal-line line75"></div>
              <div className="horizontal-line line50"></div>
              <div className="horizontal-line line25"></div>
              <div className="horizontal-line line0"></div>

              {trendData.length > 0 ? (
                <div className="trend-points">

                  {trendData.map((item, index) => (
                    <div
                      className="trend-point-wrapper"
                      key={index}
                      style={{
                        left:
                          trendData.length === 1
                            ? "50%"
                            : `${
                                (index /
                                  (trendData.length - 1)) *
                                100
                              }%`,
                        bottom: `${item.value}%`,
                      }}
                    >
                      <div className="trend-value">
                        {item.value}%
                      </div>

                      <div className="trend-point"></div>

                      <span className="trend-label">
                        {item.label}
                      </span>
                    </div>
                  ))}

                  {/* Connecting line */}

                  {trendData.length > 1 && (
                    <svg
                      className="trend-svg"
                      viewBox="0 0 100 100"
                      preserveAspectRatio="none"
                    >
                      <polyline
                        points={trendData
                          .map((item, index) => {
                            const x =
                              trendData.length === 1
                                ? 50
                                : (index /
                                    (trendData.length - 1)) *
                                  100;

                            const y =
                              100 - item.value;

                            return `${x},${y}`;
                          })
                          .join(" ")}
                        fill="none"
                        stroke="#2474e8"
                        strokeWidth="1.5"
                        vectorEffect="non-scaling-stroke"
                      />
                    </svg>
                  )}

                </div>
              ) : (
                <div className="no-data">
                  No test data available
                </div>
              )}

            </div>

          </div>

        </div>

        {/* SUBJECT ACCURACY */}

        <div className="chart-card">

          <h3>Subject accuracy</h3>

          <div className="bar-chart">

            <div className="bar-y-axis">
              <span>100</span>
              <span>75</span>
              <span>50</span>
              <span>25</span>
              <span>0</span>
            </div>

            <div className="bar-main">

              <div className="bar-grid-line line100"></div>
              <div className="bar-grid-line line75"></div>
              <div className="bar-grid-line line50"></div>
              <div className="bar-grid-line line25"></div>
              <div className="bar-grid-line line0"></div>

              {subjectData.length > 0 ? (
                <div className="bars">

                  {subjectData.map((item, index) => (
                    <div className="bar-item" key={index}>

                      <div
                        className="bar"
                        style={{
                          height: `${item.value}%`,
                        }}
                      >
                        <span>{item.value}%</span>
                      </div>

                      <p>{item.subject}</p>

                    </div>
                  ))}

                </div>
              ) : (
                <div className="no-data">
                  No subject data available
                </div>
              )}

            </div>

          </div>

        </div>

      </div>

      {/* ================= BOTTOM ================= */}

      <div className="bottom-grid">

        {/* STRENGTHS */}

        <div className="info-card">

          <h3>
            <span className="strength-icon">
              ↗
            </span>

            Strengths
          </h3>

          {strengths.length > 0 ? (
            strengths.map((item, index) => (
              <div
                className="strength-item"
                key={index}
              >

                <div className="strength-header">

                  <span>{item.subject}</span>

                  <span>{item.value}%</span>

                </div>

                <div className="progress-track">

                  <div
                    className="progress-value"
                    style={{
                      width: `${item.value}%`,
                    }}
                  ></div>

                </div>

              </div>
            ))
          ) : (
            <p className="empty-text">
              Complete a test to see your strengths.
            </p>
          )}

        </div>

        {/* FOCUS AREAS */}

        <div className="info-card">

          <h3>
            <span className="focus-icon">
              ↘
            </span>

            Focus areas
          </h3>

          {focusAreas.length > 0 ? (
            focusAreas.map((item, index) => (
              <div
                className="focus-item"
                key={index}
              >

                <span className="target-icon">
                  ◎
                </span>

                <span>{item.subject}</span>

                <strong>
                  {item.value}%
                </strong>

              </div>
            ))
          ) : (
            <p className="empty-text">
              Complete a test to see your focus areas.
            </p>
          )}

        </div>

      </div>

    </div>
  );
}