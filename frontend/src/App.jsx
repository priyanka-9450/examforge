import { useState, useEffect } from "react";
import "./App.css";

import Dashboard from "./pages/Dashboard";
import MockTest from "./pages/MockTest";
import Analytics from "./pages/Analytics";
import AITutor from "./pages/AITutor";
import Quiz from "./pages/Quiz";

const API_URL = import.meta.env.VITE_API_URL;


// =====================================================
// ICONS
// =====================================================

const ShieldIcon = () => (
  <svg
    width="15"
    height="15"
    viewBox="0 0 24 24"
    fill="none"
    stroke="#2563EB"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
  </svg>
);


const GraduationIcon = ({ color = "white" }) => (
  <svg
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="none"
    stroke={color}
    strokeWidth="2.5"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M22 10v6" />
    <path d="M2 10l10-5 10 5-10 5z" />
    <path d="M6 12v5c3 3 9 3 12 0v-5" />
  </svg>
);


const ArrowRightIcon = () => (
  <svg
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="none"
    stroke="white"
    strokeWidth="2.5"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M5 12h14" />
    <path d="M12 5l7 7-7 7" />
  </svg>
);


const EyeIcon = ({ show }) =>
  show ? (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="#888"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  ) : (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="#888"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M17.94 17.94A10.07 10.07 0 0112 20c-7 0-11-8-11-8a18.45 18.45 0 015.06-5.94" />
      <path d="M9.9 4.24A9.12 9.12 0 0112 4c7 0 11 8 11 8a18.5 18.5 0 01-2.16 3.19" />
      <line x1="1" y1="1" x2="23" y2="23" />
    </svg>
  );


const ClipboardIcon = () => (
  <svg
    width="22"
    height="22"
    viewBox="0 0 24 24"
    fill="none"
    stroke="#2563EB"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <rect x="8" y="2" width="8" height="4" rx="1" />
    <path d="M16 4h2a2 2 0 012 2v14a2 2 0 01-2 2H6a2 2 0 01-2-2V6a2 2 0 012-2h2" />
    <path d="M9 12h6M9 16h6" />
  </svg>
);


const ChartIcon = () => (
  <svg
    width="22"
    height="22"
    viewBox="0 0 24 24"
    fill="none"
    stroke="#2563EB"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <line x1="6" y1="20" x2="6" y2="12" />
    <line x1="12" y1="20" x2="12" y2="6" />
    <line x1="18" y1="20" x2="18" y2="14" />
  </svg>
);


const AITutorIcon = () => (
  <svg
    width="22"
    height="22"
    viewBox="0 0 24 24"
    fill="none"
    stroke="#2563EB"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <circle cx="12" cy="12" r="3" />
    <path d="M12 1v6M12 17v6" />
    <path d="M4.2 4.2l4.2 4.2M15.6 15.6l4.2 4.2" />
    <path d="M1 12h6M17 12h6" />
    <path d="M4.2 19.8l4.2-4.2M15.6 8.4l4.2-4.2" />
  </svg>
);


const RankIcon = () => (
  <svg
    width="22"
    height="22"
    viewBox="0 0 24 24"
    fill="none"
    stroke="#2563EB"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M12 15a6 6 0 100-12 6 6 0 000 12z" />
    <path d="M8.5 13.5L7 22l5-3 5 3-1.5-8.5" />
  </svg>
);


const CheckIcon = () => (
  <svg
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="none"
    stroke="#2563EB"
    strokeWidth="2.5"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M20 6L9 17l-5-5" />
  </svg>
);


// =====================================================
// SIDEBAR ICONS
// =====================================================

const DashboardIcon = () => (
  <svg
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
  >
    <rect x="3" y="3" width="7" height="7" />
    <rect x="14" y="3" width="7" height="7" />
    <rect x="3" y="14" width="7" height="7" />
    <rect x="14" y="14" width="7" height="7" />
  </svg>
);


const MockTestIcon = () => (
  <svg
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
  >
    <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z" />
    <path d="M14 2v6h6" />
    <path d="M9 13h6" />
    <path d="M9 17h4" />
  </svg>
);


const AnalyticsIcon = () => (
  <svg
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
  >
    <line x1="6" y1="20" x2="6" y2="12" />
    <line x1="12" y1="20" x2="12" y2="6" />
    <line x1="18" y1="20" x2="18" y2="14" />
  </svg>
);


const AIIcon = () => (
  <svg
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
  >
    <circle cx="12" cy="12" r="3" />
    <path d="M12 1v4M12 19v4" />
    <path d="M4.2 4.2l2.8 2.8M17 17l2.8 2.8" />
    <path d="M1 12h4M19 12h4" />
    <path d="M4.2 19.8l2.8-2.8M17 7l2.8-2.8" />
  </svg>
);


const SignOutIcon = () => (
  <svg
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
  >
    <path d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4" />
    <path d="M16 17l5-5-5-5" />
    <path d="M21 12H9" />
  </svg>
);


// =====================================================
// DATA
// =====================================================

const categories = [
  "UPSC",
  "UPPCS",
  "SSC",
  "Banking",
  "Railway",
  "State Police",
  "WB Police",
];


// =====================================================
// LANDING PAGE
// =====================================================

function LandingPage({ navigate }) {
  const [activePill, setActivePill] = useState(null);

  return (
    <div className="page">

      <nav className="navbar">

        <div className="logo">
          <div className="logo-icon">
            <GraduationIcon />
          </div>

          <span className="logo-text">
            ExamForge
          </span>
        </div>


        <div className="nav-actions">

          <button
            type="button"
            className="btn-signin"
            onClick={() => navigate("signin")}
          >
            Sign in
          </button>

          <button
            type="button"
            className="btn-get-started"
            onClick={() => navigate("signup")}
          >
            Get started
          </button>

        </div>

      </nav>


      <section className="hero">

        <div className="badge">
          <ShieldIcon />

          <span>
            Built for serious government exam aspirants
          </span>
        </div>


        <h1 className="hero-headline">
          Practice smarter.

          <span className="headline-blue">
            Score
            <br />
            higher.
          </span>
        </h1>


        <p className="hero-subtext">
          Mock tests, performance analytics and an AI tutor
          for UPSC, UPPCS, SSC, Banking, Railway and Police
          exams — all in one place.
        </p>


        <div className="cta-row">

          <button
            type="button"
            className="btn-start"
            onClick={() => navigate("signup")}
          >
            Start free
            <ArrowRightIcon />
          </button>


          <button
            type="button"
            className="btn-explore"
            onClick={() => navigate("signup")}
          >
            Explore mock tests
          </button>

        </div>


        <div className="categories">

          {categories.map((cat) => (
            <span
              key={cat}
              className={`pill ${
                activePill === cat
                  ? "pill-active"
                  : ""
              }`}
              onMouseEnter={() => setActivePill(cat)}
              onMouseLeave={() => setActivePill(null)}
            >
              {cat}
            </span>
          ))}

        </div>

      </section>


      <section className="features-section">

        <div className="features-grid">

          <div className="feature-card">
            <div className="feature-icon-wrap">
              <ClipboardIcon />
            </div>

            <h3 className="feature-title">
              Realistic Mock Tests
            </h3>

            <p className="feature-desc">
              Full mocks, sectional & topic tests with
              exam-grade timing and negative marking.
            </p>
          </div>


          <div className="feature-card">

            <div className="feature-icon-wrap">
              <ChartIcon />
            </div>

            <h3 className="feature-title">
              Deep Analytics
            </h3>

            <p className="feature-desc">
              Track accuracy, percentile, strengths and
              weak topics over time.
            </p>

          </div>


          <div className="feature-card">

            <div className="feature-icon-wrap">
              <AITutorIcon />
            </div>

            <h3 className="feature-title">
              AI Tutor
            </h3>

            <p className="feature-desc">
              Get instant, exam-focused explanations and
              study help, 24/7.
            </p>

          </div>


          <div className="feature-card">

            <div className="feature-icon-wrap">
              <RankIcon />
            </div>

            <h3 className="feature-title">
              Percentile & Ranks
            </h3>

            <p className="feature-desc">
              See where you stand against other aspirants
              on every test.
            </p>

          </div>

        </div>

      </section>


      <section className="cutoff-section">

        <div className="cutoff-container">

          <h2 className="cutoff-title">
            Everything you need to clear the cut-off
          </h2>

          <p className="cutoff-desc">
            Stop guessing where you stand. ExamForge gives
            you exam-accurate practice and the insights to
            fix your weak areas fast.
          </p>


          <button
            type="button"
            className="btn-start cutoff-cta"
            onClick={() => navigate("signup")}
          >
            Create free account
            <ArrowRightIcon />
          </button>


          <ul className="cutoff-list">

            <li>
              <CheckIcon />
              Exam-grade timing & negative marking
            </li>

            <li>
              <CheckIcon />
              Subject and topic-wise breakdowns
            </li>

            <li>
              <CheckIcon />
              Percentile and rank on every test
            </li>

            <li>
              <CheckIcon />
              AI tutor for instant doubt solving
            </li>

          </ul>

        </div>

      </section>


      <footer className="footer">
        <p>
          ExamForge © 2026 ExamForge. Built for aspirants.
        </p>
      </footer>

    </div>
  );
}


// =====================================================
// SIGN IN
// =====================================================

function SignInPage({ navigate, setUser }) {

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [showPass, setShowPass] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);


  const handleSignIn = async () => {

    setError("");

    if (!email || !password) {
      setError("Please fill in all fields");
      return;
    }

    setLoading(true);

    try {

      const res = await fetch(
        `${API_URL}/auth/login`,
        {
          method: "POST",

          headers: {
            "Content-Type": "application/json",
          },

          body: JSON.stringify({
            email,
            password,
          }),
        }
      );


      const data = await res.json();


      if (!res.ok) {
        throw new Error(
          data.message || "Login failed"
        );
      }


      localStorage.setItem(
        "token",
        data.token
      );


      localStorage.setItem(
        "user",
        JSON.stringify(data.user)
      );


      setUser(data.user);

      navigate("dashboard");

    } catch (err) {

      setError(
        err.message || "Something went wrong"
      );

    } finally {

      setLoading(false);

    }
  };


  return (
    <div className="auth-page">

      <div className="auth-container">

        <div className="auth-logo">

          <div className="logo-icon-blue">
            <GraduationIcon />
          </div>

          <span className="logo-text">
            ExamForge
          </span>

        </div>


        <h1 className="auth-title">
          Welcome back
        </h1>


        <p className="auth-subtitle">
          Sign in to continue your prep.
        </p>


        {error && (
          <div className="auth-error">
            {error}
          </div>
        )}


        <div className="form-group">

          <label className="form-label">
            Email
          </label>

          <input
            className="form-input"
            type="email"
            placeholder="you@example.com"
            value={email}
            onChange={(e) =>
              setEmail(e.target.value)
            }
          />

        </div>


        <div className="form-group">

          <div className="label-row">

            <label className="form-label">
              Password
            </label>

            <button
              type="button"
              className="forgot-btn"
            >
              Forgot?
            </button>

          </div>


          <div className="input-wrapper">

            <input
              className="form-input"
              type={
                showPass
                  ? "text"
                  : "password"
              }
              placeholder="••••••••"
              value={password}
              onChange={(e) =>
                setPassword(e.target.value)
              }
            />


            <button
              type="button"
              className="eye-btn"
              onClick={() =>
                setShowPass(!showPass)
              }
            >
              <EyeIcon show={showPass} />
            </button>

          </div>

        </div>


        <button
          type="button"
          className="btn-auth"
          onClick={handleSignIn}
          disabled={loading}
        >
          {loading
            ? "Signing in..."
            : "Sign in"}
        </button>


        <p className="auth-switch">

          New to ExamForge?

          <button
            type="button"
            className="link-btn"
            onClick={() =>
              navigate("signup")
            }
          >
            Sign up
          </button>

        </p>


        <button
          type="button"
          className="back-btn"
          onClick={() =>
            navigate("landing")
          }
        >
          ← Back to home
        </button>

      </div>

    </div>
  );
}


// =====================================================
// SIGN UP
// =====================================================

function SignUpPage({ navigate, setUser }) {

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [showPass, setShowPass] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);


  const handleSignUp = async () => {

    setError("");

    if (!name || !email || !password) {
      setError("Please fill in all fields");
      return;
    }


    if (password.length < 6) {
      setError(
        "Password must be at least 6 characters"
      );
      return;
    }


    setLoading(true);


    try {

      const res = await fetch(
        `${API_URL}/auth/signup`,
        {
          method: "POST",

          headers: {
            "Content-Type": "application/json",
          },

          body: JSON.stringify({
            name,
            email,
            password,
          }),
        }
      );


      const data = await res.json();


      if (!res.ok) {
        throw new Error(
          data.message || "Signup failed"
        );
      }


      localStorage.setItem(
        "token",
        data.token
      );


      localStorage.setItem(
        "user",
        JSON.stringify(data.user)
      );


      setUser(data.user);

      navigate("dashboard");

    } catch (err) {

      setError(
        err.message || "Something went wrong"
      );

    } finally {

      setLoading(false);

    }

  };


  return (
    <div className="auth-page">

      <div className="auth-container">

        <div className="auth-logo">

          <div className="logo-icon-blue">
            <GraduationIcon />
          </div>

          <span className="logo-text">
            ExamForge
          </span>

        </div>


        <h1 className="auth-title">
          Create account
        </h1>


        <p className="auth-subtitle">
          Start your free prep journey today.
        </p>


        {error && (
          <div className="auth-error">
            {error}
          </div>
        )}


        <div className="form-group">

          <label className="form-label">
            Full Name
          </label>

          <input
            className="form-input"
            type="text"
            placeholder="Your full name"
            value={name}
            onChange={(e) =>
              setName(e.target.value)
            }
          />

        </div>


        <div className="form-group">

          <label className="form-label">
            Email
          </label>

          <input
            className="form-input"
            type="email"
            placeholder="you@example.com"
            value={email}
            onChange={(e) =>
              setEmail(e.target.value)
            }
          />

        </div>


        <div className="form-group">

          <label className="form-label">
            Password
          </label>


          <div className="input-wrapper">

            <input
              className="form-input"
              type={
                showPass
                  ? "text"
                  : "password"
              }
              placeholder="Create a password"
              value={password}
              onChange={(e) =>
                setPassword(e.target.value)
              }
            />


            <button
              type="button"
              className="eye-btn"
              onClick={() =>
                setShowPass(!showPass)
              }
            >
              <EyeIcon show={showPass} />
            </button>

          </div>

        </div>


        <button
          type="button"
          className="btn-auth"
          onClick={handleSignUp}
          disabled={loading}
        >
          {loading
            ? "Creating account..."
            : "Get started free"}
        </button>


        <p className="auth-switch">

          Already have an account?

          <button
            type="button"
            className="link-btn"
            onClick={() =>
              navigate("signin")
            }
          >
            Sign in
          </button>

        </p>


        <button
          type="button"
          className="back-btn"
          onClick={() =>
            navigate("landing")
          }
        >
          ← Back to home
        </button>

      </div>

    </div>
  );
}


// =====================================================
// SIDEBAR
// =====================================================

function Sidebar({
  page,
  navigate,
  onSignOut,
}) {

  return (

    <aside className="app-sidebar">

      {/* LOGO */}

      <div className="sidebar-logo">

        <div className="sidebar-logo-icon">
          <GraduationIcon />
        </div>

        <span>
          ExamForge
        </span>

      </div>


      {/* NAVIGATION */}

      <div className="sidebar-navigation">

        <button
          type="button"
          className={`sidebar-item ${
            page === "dashboard"
              ? "active"
              : ""
          }`}
          onClick={() => navigate("dashboard")}
        >

          <DashboardIcon />

          <span>
            Dashboard
          </span>

        </button>


        <button
          type="button"
          className={`sidebar-item ${
            page === "mocktest"
              ? "active"
              : ""
          }`}
          onClick={() => navigate("mocktest")}
        >

          <MockTestIcon />

          <span>
            Mock Tests
          </span>

        </button>


        <button
          type="button"
          className={`sidebar-item ${
            page === "analytics"
              ? "active"
              : ""
          }`}
          onClick={() => navigate("analytics")}
        >

          <AnalyticsIcon />

          <span>
            Analytics
          </span>

        </button>


        <button
          type="button"
          className={`sidebar-item ${
            page === "aitutor"
              ? "active"
              : ""
          }`}
          onClick={() => navigate("aitutor")}
        >

          <AIIcon />

          <span>
            AI Tutor
          </span>

        </button>

      </div>


      {/* SIGN OUT - ALWAYS BOTTOM */}

      <div className="sidebar-bottom">

        <button
          type="button"
          className="sidebar-item signout-item"
          onClick={onSignOut}
        >

          <SignOutIcon />

          <span>
            Sign out
          </span>

        </button>

      </div>

    </aside>
  );
}


// =====================================================
// APP LAYOUT
// =====================================================

function AppLayout({
  page,
  navigate,
  onSignOut,
  user,
}) {

  return (

    <div className="app-layout">

      <Sidebar
        page={page}
        navigate={navigate}
        onSignOut={onSignOut}
      />


      <main className="app-main">

        {page === "dashboard" && (
          <Dashboard
            user={user}
            navigate={navigate}
          />
        )}


        {page === "mocktest" && (
          <MockTest
            navigate={navigate}
          />
        )}


        {page === "analytics" && (
          <Analytics
            user={user}
          />
        )}


        {page === "aitutor" && (
          <AITutor
            user={user}
          />
        )}


        {page === "quiz" && (
          <Quiz
            navigate={navigate}
          />
        )}

      </main>

    </div>
  );
}


// =====================================================
// MAIN APP
// =====================================================

function App() {

  const [page, setPage] = useState("landing");

  const [user, setUser] = useState(null);


  // ---------------------------------------------------
  // RESTORE USER AFTER REFRESH
  // ---------------------------------------------------

  useEffect(() => {

    const token =
      localStorage.getItem("token");

    const savedUser =
      localStorage.getItem("user");


    if (token && savedUser) {

      try {

        const parsedUser =
          JSON.parse(savedUser);

        setUser(parsedUser);

        setPage("dashboard");

      } catch (error) {

        console.log(
          "User restore error:",
          error
        );

        localStorage.removeItem("token");
        localStorage.removeItem("user");

        setUser(null);
        setPage("landing");

      }

    }

  }, []);


  // ---------------------------------------------------
  // NAVIGATION
  // ---------------------------------------------------

  const navigate = (targetPage) => {

    setPage(targetPage);

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });

  };


  // ---------------------------------------------------
  // SIGN OUT
  // ---------------------------------------------------

  const handleSignOut = () => {

    localStorage.removeItem("token");
    localStorage.removeItem("user");

    setUser(null);

    setPage("landing");

  };


  // ---------------------------------------------------
  // LANDING
  // ---------------------------------------------------

  if (page === "landing") {

    return (
      <LandingPage
        navigate={navigate}
      />
    );

  }


  // ---------------------------------------------------
  // SIGN IN
  // ---------------------------------------------------

  if (page === "signin") {

    return (
      <SignInPage
        navigate={navigate}
        setUser={setUser}
      />
    );

  }


  // ---------------------------------------------------
  // SIGN UP
  // ---------------------------------------------------

  if (page === "signup") {

    return (
      <SignUpPage
        navigate={navigate}
        setUser={setUser}
      />
    );

  }


  // ---------------------------------------------------
  // APP
  // ---------------------------------------------------

  return (

    <AppLayout
      page={page}
      navigate={navigate}
      onSignOut={handleSignOut}
      user={user}
    />

  );
}


export default App;