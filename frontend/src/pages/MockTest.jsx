import React, { useState } from "react";
import "./MockTest.css";

const tests = [
  {
    title: "UPSC GS Prelims Mini Mock",
    category: "UPSC",
    description: "General Studies focused mini prelims mock.",
    questions: "14 Q",
    duration: "30 min",
    badge: "Full Mock",
  },
  {
    title: "Reasoning Sprint",
    category: "SSC",
    description: "Fast-paced reasoning practice set.",
    questions: "8 Q",
    duration: "15 min",
    badge: "Subject",
  },
  {
    title: "Quantitative Aptitude Practice",
    category: "SSC",
    description: "Subject-wise drill on quant fundamentals.",
    questions: "10 Q",
    duration: "20 min",
    badge: "Subject",
  },
  {
    title: "SSC CGL Full Mock 1",
    category: "SSC",
    description:
      "Comprehensive full-length mock covering all sections.",
    questions: "32 Q",
    duration: "60 min",
    badge: "Full Mock",
  },
];

const categories = [
  "All exams",
  "Banking",
  "Railway",
  "SSC",
  "State Police",
  "UPPCS",
  "UPSC",
  "West Bengal Police",
];

function MockTest({ navigate }) {
  const [activeCategory, setActiveCategory] =
    useState("All exams");

  const [search, setSearch] = useState("");

  const filteredTests = tests.filter((test) => {
    const matchesSearch =
      test.title
        .toLowerCase()
        .includes(search.toLowerCase()) ||
      test.category
        .toLowerCase()
        .includes(search.toLowerCase());

    const matchesCategory =
      activeCategory === "All exams" ||
      test.category === activeCategory;

    return matchesSearch && matchesCategory;
  });

  // ============================================
  // START TEST
  // ============================================

  const handleStartTest = (test) => {
    console.log("Starting test:", test.title);

    // Quiz page par jao
    if (navigate) {
      navigate("quiz", test);
    } else {
      console.error(
        "navigate function MockTest.jsx me nahi mila"
      );
    }
  };

  // ============================================
  // SIGN OUT
  // ============================================

  const handleSignOut = () => {
    localStorage.removeItem("token");

    if (navigate) {
      navigate("landing");
    }
  };

  return (
    <div className="app-layout">

      {/* ================= SIDEBAR ================= */}

      <aside className="sidebar">

        {/* LOGO */}

        <div className="sidebar-logo">

          <div className="logo-icon">
            🎓
          </div>

          <span className="logo-text">
            ExamForge
          </span>

        </div>


        {/* NAVIGATION */}

        <nav className="sidebar-nav">

          <button
            className="sidebar-item"
            onClick={() => navigate?.("dashboard")}
          >
            <span className="sidebar-icon">
              ▦
            </span>

            <span>
              Dashboard
            </span>
          </button>


          <button
            className="sidebar-item active"
            onClick={() => navigate?.("mocktest")}
          >
            <span className="sidebar-icon">
              ▣
            </span>

            <span>
              Mock Tests
            </span>
          </button>


          <button
            className="sidebar-item"
            onClick={() => navigate?.("analytics")}
          >
            <span className="sidebar-icon">
              ▥
            </span>

            <span>
              Analytics
            </span>
          </button>


          <button
            className="sidebar-item"
            onClick={() => navigate?.("aitutor")}
          >
            <span className="sidebar-icon">
              ☼
            </span>

            <span>
              AI Tutor
            </span>
          </button>

        </nav>


        {/* ================= SIGN OUT ================= */}

        <div className="sidebar-bottom">

          <button
            className="signout-btn"
            onClick={handleSignOut}
          >

            <span className="sidebar-icon">
              ↪
            </span>

            <span>
              Sign out
            </span>

          </button>

        </div>

      </aside>


      {/* ================= MAIN CONTENT ================= */}

      <main className="main-content">

        {/* HEADER */}

        <div className="page-header">

          <h1 className="page-title">
            Mock Tests
          </h1>

          <p className="page-subtitle">
            Pick a test and start practicing.
          </p>

        </div>


        {/* SEARCH */}

        <div className="search-container">

          <input
            type="text"
            className="search-box"
            placeholder="Search tests..."
            value={search}
            onChange={(e) =>
              setSearch(e.target.value)
            }
          />

        </div>


        {/* CATEGORY */}

        <div className="category-tabs">

          {categories.map((category) => (

            <button
              key={category}
              className={`category-btn ${
                activeCategory === category
                  ? "active"
                  : ""
              }`}
              onClick={() =>
                setActiveCategory(category)
              }
            >
              {category}
            </button>

          ))}

        </div>


        {/* TEST CARDS */}

        <div className="test-grid">

          {filteredTests.length > 0 ? (

            filteredTests.map((test, index) => (

              <div
                className="test-card"
                key={index}
              >

                {/* CARD TOP */}

                <div className="test-card-top">

                  <h2 className="test-title">
                    {test.title}
                  </h2>

                  <span className="test-badge">
                    {test.badge}
                  </span>

                </div>


                {/* CATEGORY */}

                <p className="test-category">
                  {test.category}
                </p>


                {/* DESCRIPTION */}

                <p className="test-description">
                  {test.description}
                </p>


                {/* META */}

                <div className="test-meta">

                  <span className="meta-item">

                    <span className="meta-icon">
                      ▧
                    </span>

                    {test.questions}

                  </span>


                  <span className="meta-item">

                    <span className="meta-icon">
                      ◷
                    </span>

                    {test.duration}

                  </span>

                </div>


                {/* ================= START TEST ================= */}

                <button
                  type="button"
                  className="start-test-btn"
                  onClick={() =>
                    handleStartTest(test)
                  }
                >
                  Start test
                </button>

              </div>

            ))

          ) : (

            <div className="no-results">
              No tests found.
            </div>

          )}

        </div>

      </main>

    </div>
  );
}

export default MockTest;