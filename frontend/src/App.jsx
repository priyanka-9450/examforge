import { useState, useEffect } from "react";
import "./App.css";

const API_URL = "http://localhost:5000/api";

// =====================
// ICONS
// =====================
const ShieldIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#2563EB" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
  </svg>
);

const GraduationIcon = ({ color = "white" }) => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
    <path d="M6 12v5c3 3 9 3 12 0v-5" />
  </svg>
);

const ArrowRightIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M5 12h14M12 5l7 7-7 7" />
  </svg>
);

const EyeIcon = ({ show }) =>
  show ? (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#888" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  ) : (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#888" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M17.94 17.94A10.07 10.07 0 0112 20c-7 0-11-8-11-8a18.45 18.45 0 015.06-5.94" />
      <path d="M9.9 4.24A9.12 9.12 0 0112 4c7 0 11 8 11 8a18.5 18.5 0 01-2.16 3.19" />
      <line x1="1" y1="1" x2="23" y2="23" />
    </svg>
  );

const ClipboardIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#2563EB" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="8" y="2" width="8" height="4" rx="1" />
    <path d="M16 4h2a2 2 0 012 2v14a2 2 0 01-2 2H6a2 2 0 01-2-2V6a2 2 0 012-2h2" />
    <path d="M9 12h6M9 16h6" />
  </svg>
);

const ChartIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#2563EB" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="6" y1="20" x2="6" y2="12" />
    <line x1="12" y1="20" x2="12" y2="6" />
    <line x1="18" y1="20" x2="18" y2="14" />
  </svg>
);

const AITutorIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#2563EB" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="3" />
    <path d="M12 1v6M12 17v6M4.2 4.2l4.2 4.2M15.6 15.6l4.2 4.2M1 12h6M17 12h6M4.2 19.8l4.2-4.2M15.6 8.4l4.2-4.2" />
  </svg>
);

const RankIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#2563EB" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 15a6 6 0 100-12 6 6 0 000 12z" />
    <path d="M8.5 13.5L7 22l5-3 5 3-1.5-8.5" />
  </svg>
);

const CheckIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#2563EB" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20 6L9 17l-5-5" />
  </svg>
);

// Dashboard Icons
const DashboardIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="3" width="7" height="7" /><rect x="14" y="3" width="7" height="7" />
    <rect x="3" y="14" width="7" height="7" /><rect x="14" y="14" width="7" height="7" />
  </svg>
);

const MockTestIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z" />
    <path d="M14 2v6h6M9 13h6M9 17h4" />
  </svg>
);

const AnalyticsIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="6" y1="20" x2="6" y2="12" /><line x1="12" y1="20" x2="12" y2="6" />
    <line x1="18" y1="20" x2="18" y2="14" />
  </svg>
);

const AIIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="3" />
    <path d="M12 1v4M12 19v4M4.2 4.2l2.8 2.8M17 17l2.8 2.8M1 12h4M19 12h4M4.2 19.8l2.8-2.8M17 7l2.8-2.8" />
  </svg>
);

const SignOutIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4M16 17l5-5-5-5M21 12H9" />
  </svg>
);

const categories = ["UPSC", "UPPCS", "SSC", "Banking", "Railway", "State Police", "WB Police"];

const recommendedTests = [
  { name: "UPSC GS Prelims Mini Mock", category: "UPSC", questions: 14, time: 30 },
  { name: "Reasoning Sprint", category: "SSC", questions: 8, time: 15 },
  { name: "Quantitative Aptitude Practice", category: "SSC", questions: 10, time: 20 },
  { name: "SSC CGL Full Mock 1", category: "SSC", questions: 32, time: 60 },
];

// =====================
// DASHBOARD PAGE
// =====================
function DashboardPage({ user, onSignOut }) {
  const [activePage, setActivePage] = useState("dashboard");

  const stats = [
    { label: "Tests taken", value: "1", icon: "📋" },
    { label: "Avg accuracy", value: "0%", icon: "🎯" },
    { label: "Best percentile", value: "0", icon: "🏆" },
    { label: "Day streak", value: "1", icon: "🔥" },
  ];

  return (
    <div className="dashboard-layout">
      {/* SIDEBAR */}
      <aside className="sidebar">
        <div className="sidebar-logo">
          <div className="logo-icon"><GraduationIcon /></div>
          <span className="logo-text">ExamForge</span>
        </div>

        <nav className="sidebar-nav">
          <button
            className={`sidebar-btn ${activePage === "dashboard" ? "sidebar-btn-active" : ""}`}
            onClick={() => setActivePage("dashboard")}
          >
            <DashboardIcon /> Dashboard
          </button>
          <button
            className={`sidebar-btn ${activePage === "tests" ? "sidebar-btn-active" : ""}`}
            onClick={() => setActivePage("tests")}
          >
            <MockTestIcon /> Mock Tests
          </button>
          <button
            className={`sidebar-btn ${activePage === "analytics" ? "sidebar-btn-active" : ""}`}
            onClick={() => setActivePage("analytics")}
          >
            <AnalyticsIcon /> Analytics
          </button>
          <button
            className={`sidebar-btn ${activePage === "ai" ? "sidebar-btn-active" : ""}`}
            onClick={() => setActivePage("ai")}
          >
            <AIIcon /> AI Tutor
          </button>
        </nav>

        <button className="sidebar-signout" onClick={onSignOut}>
          <SignOutIcon /> Sign out
        </button>
      </aside>

      {/* MAIN CONTENT */}
      <main className="dashboard-main">
        <div className="dashboard-header">
          <h1 className="dashboard-greeting">
            Hi, {user?.name || "Student"} 👋
          </h1>
          <p className="dashboard-subtext">Here's your prep at a glance.</p>
        </div>

        {/* STATS */}
        <div className="stats-grid">
          {stats.map((stat) => (
            <div key={stat.label} className="stat-card">
              <span className="stat-icon">{stat.icon}</span>
              <span className="stat-value">{stat.value}</span>
              <span className="stat-label">{stat.label}</span>
            </div>
          ))}
        </div>

        {/* BOTTOM GRID */}
        <div className="dashboard-bottom">
          {/* RECOMMENDED TESTS */}
          <div className="dashboard-card">
            <div className="card-header">
              <h2 className="card-title">Recommended tests</h2>
              <button className="view-all-btn">View all →</button>
            </div>
            <div className="test-list">
              {recommendedTests.map((test) => (
                <button key={test.name} className="test-item">
                  <div>
                    <p className="test-name">{test.name}</p>
                    <p className="test-meta">{test.category} · {test.questions} Q · {test.time} min</p>
                  </div>
                  <span className="test-arrow">→</span>
                </button>
              ))}
            </div>
          </div>

          {/* RECENT RESULTS */}
          <div className="dashboard-card">
            <h2 className="card-title">Recent results</h2>
            <div className="recent-result">
              <div>
                <p className="result-score">Score 0/28</p>
                <p className="result-date">06 Jun</p>
              </div>
              <span className="result-acc">0% acc</span>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

// =====================
// LANDING PAGE
// =====================
function LandingPage({ navigate }) {
  const [activePill, setActivePill] = useState(null);

  return (
    <div className="page">
      <nav className="navbar">
        <div className="logo">
          <div className="logo-icon"><GraduationIcon /></div>
          <span className="logo-text">ExamForge</span>
        </div>
        <div className="nav-actions">
          <button className="btn-signin" onClick={() => navigate("signin")}>Sign in</button>
          <button className="btn-get-started" onClick={() => navigate("signup")}>Get started</button>
        </div>
      </nav>

      <section className="hero">
        <div className="badge"><ShieldIcon /><span>Built for serious government exam aspirants</span></div>
        <h1 className="hero-headline">Practice smarter. <span className="headline-blue">Score<br />higher.</span></h1>
        <p className="hero-subtext">Mock tests, performance analytics and an AI tutor for UPSC, UPPCS, SSC, Banking, Railway and Police exams — all in one place.</p>
        <div className="cta-row">
          <button className="btn-start" onClick={() => navigate("signup")}>Start free <ArrowRightIcon /></button>
          <button className="btn-explore" onClick={() => navigate("signup")}>Explore mock tests</button>
        </div>
        <div className="categories">
          {categories.map((cat) => (
            <span key={cat} className={`pill ${activePill === cat ? "pill-active" : ""}`}
              onMouseEnter={() => setActivePill(cat)} onMouseLeave={() => setActivePill(null)}>{cat}</span>
          ))}
        </div>
      </section>

      <section className="features-section">
        <div className="features-grid">
          <div className="feature-card"><div className="feature-icon-wrap"><ClipboardIcon /></div><h3 className="feature-title">Realistic Mock Tests</h3><p className="feature-desc">Full mocks, sectional &amp; topic tests with exam-grade timing and negative marking.</p></div>
          <div className="feature-card"><div className="feature-icon-wrap"><ChartIcon /></div><h3 className="feature-title">Deep Analytics</h3><p className="feature-desc">Track accuracy, percentile, strengths and weak topics over time.</p></div>
          <div className="feature-card"><div className="feature-icon-wrap"><AITutorIcon /></div><h3 className="feature-title">AI Tutor</h3><p className="feature-desc">Get instant, exam-focused explanations and study help, 24/7.</p></div>
          <div className="feature-card"><div className="feature-icon-wrap"><RankIcon /></div><h3 className="feature-title">Percentile &amp; Ranks</h3><p className="feature-desc">See where you stand against other aspirants on every test.</p></div>
        </div>
      </section>

      <section className="cutoff-section">
        <div className="cutoff-container">
          <h2 className="cutoff-title">Everything you need to clear the cut-off</h2>
          <p className="cutoff-desc">Stop guessing where you stand. ExamForge gives you exam-accurate practice and the insights to fix your weak areas fast.</p>
          <button className="btn-start cutoff-cta" onClick={() => navigate("signup")}>Create free account <ArrowRightIcon /></button>
          <ul className="cutoff-list">
            <li><CheckIcon /> Exam-grade timing &amp; negative marking</li>
            <li><CheckIcon /> Subject and topic-wise breakdowns</li>
            <li><CheckIcon /> Percentile and rank on every test</li>
            <li><CheckIcon /> AI tutor for instant doubt solving</li>
          </ul>
        </div>
      </section>

      <footer className="footer"><p>ExamForge &copy; 2026 ExamForge. Built for aspirants.</p></footer>
    </div>
  );
}

// =====================
// SIGN IN PAGE
// =====================
function SignInPage({ navigate, setUser }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSignIn = async () => {
    setError("");
    if (!email || !password) { setError("Please fill in all fields"); return; }
    setLoading(true);
    try {
      const res = await fetch(`${API_URL}/auth/login`, {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Login failed");
      localStorage.setItem("token", data.token);
      setUser(data.user);
    } catch (err) { setError(err.message); }
    finally { setLoading(false); }
  };

  return (
    <div className="auth-page">
      <div className="auth-container">
        <div className="auth-logo"><div className="logo-icon-blue"><GraduationIcon /></div><span className="logo-text">ExamForge</span></div>
        <h1 className="auth-title">Welcome back</h1>
        <p className="auth-subtitle">Sign in to continue your prep.</p>
        {error && <div className="auth-error">{error}</div>}
        <div className="form-group">
          <label className="form-label">Email</label>
          <input className="form-input" type="email" placeholder="you@example.com" value={email} onChange={(e) => setEmail(e.target.value)} />
        </div>
        <div className="form-group">
          <div className="label-row"><label className="form-label">Password</label><button className="forgot-btn">Forgot?</button></div>
          <div className="input-wrapper">
            <input className="form-input" type={showPass ? "text" : "password"} placeholder="••••••••" value={password} onChange={(e) => setPassword(e.target.value)} />
            <button className="eye-btn" onClick={() => setShowPass(!showPass)}><EyeIcon show={showPass} /></button>
          </div>
        </div>
        <button className="btn-auth" onClick={handleSignIn} disabled={loading}>{loading ? "Signing in..." : "Sign in"}</button>
        <p className="auth-switch">New to ExamForge? <button className="link-btn" onClick={() => navigate("signup")}>Sign up</button></p>
        <button className="back-btn" onClick={() => navigate("landing")}>← Back to home</button>
      </div>
    </div>
  );
}

// =====================
// SIGN UP PAGE
// =====================
function SignUpPage({ navigate, setUser }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSignUp = async () => {
    setError("");
    if (!name || !email || !password) { setError("Please fill in all fields"); return; }
    if (password.length < 6) { setError("Password must be at least 6 characters"); return; }
    setLoading(true);
    try {
      const res = await fetch(`${API_URL}/auth/signup`, {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Signup failed");
      localStorage.setItem("token", data.token);
      setUser(data.user);
    } catch (err) { setError(err.message); }
    finally { setLoading(false); }
  };

  return (
    <div className="auth-page">
      <div className="auth-container">
        <div className="auth-logo"><div className="logo-icon-blue"><GraduationIcon /></div><span className="logo-text">ExamForge</span></div>
        <h1 className="auth-title">Create account</h1>
        <p className="auth-subtitle">Start your free prep journey today.</p>
        {error && <div className="auth-error">{error}</div>}
        <div className="form-group"><label className="form-label">Full Name</label><input className="form-input" type="text" placeholder="Your full name" value={name} onChange={(e) => setName(e.target.value)} /></div>
        <div className="form-group"><label className="form-label">Email</label><input className="form-input" type="email" placeholder="you@example.com" value={email} onChange={(e) => setEmail(e.target.value)} /></div>
        <div className="form-group">
          <label className="form-label">Password</label>
          <div className="input-wrapper">
            <input className="form-input" type={showPass ? "text" : "password"} placeholder="Create a password" value={password} onChange={(e) => setPassword(e.target.value)} />
            <button className="eye-btn" onClick={() => setShowPass(!showPass)}><EyeIcon show={showPass} /></button>
          </div>
        </div>
        <button className="btn-auth" onClick={handleSignUp} disabled={loading}>{loading ? "Creating account..." : "Get started free"}</button>
        <p className="auth-switch">Already have an account? <button className="link-btn" onClick={() => navigate("signin")}>Sign in</button></p>
        <button className="back-btn" onClick={() => navigate("landing")}>← Back to home</button>
      </div>
    </div>
  );
}

// =====================
// APP ROOT
// =====================
export default function App() {
  const [user, setUser] = useState(null);
  const [page, setPage] = useState("landing");

  const navigate = (p) => setPage(p);

  const handleSetUser = (u) => {
    setUser(u);
    setPage("dashboard");
  };

  const handleSignOut = () => {
    localStorage.removeItem("token");
    setUser(null);
    setPage("landing");
  };

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) {
      fetch(`${API_URL}/auth/me`, { headers: { Authorization: `Bearer ${token}` } })
        .then((res) => (res.ok ? res.json() : null))
        .then((data) => { if (data) { setUser(data.user); setPage("dashboard"); } })
        .catch(() => {});
    }
  }, []);

  if (user && page === "dashboard") return <DashboardPage user={user} onSignOut={handleSignOut} />;
  if (page === "signin") return <SignInPage navigate={navigate} setUser={handleSetUser} />;
  if (page === "signup") return <SignUpPage navigate={navigate} setUser={handleSetUser} />;
  return <LandingPage navigate={navigate} />;
}