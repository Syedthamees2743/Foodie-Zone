import { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";

function Signup() {
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [particles, setParticles] = useState([]);

  useEffect(() => {
    setParticles(
      Array.from({ length: 30 }, (_, i) => ({
        id: i,
        left: Math.random() * 100,
        top: Math.random() * 100,
        size: Math.random() * 4 + 2,
        delay: Math.random() * 8,
        duration: Math.random() * 10 + 12,
        opacity: Math.random() * 0.15 + 0.03,
      })),
    );
  }, []);

  const handleSignup = (e) => {
    e.preventDefault();
    const users = JSON.parse(localStorage.getItem("users")) || [];
    if (users.some((u) => u.email === email)) {
      alert("This email is already registered.");
      return;
    }
    users.push({ name, email, password });
    localStorage.setItem("users", JSON.stringify(users));
    alert("Account created! Please log in.");
    navigate("/login");
  };

  const icons = [
    "fa-pizza-slice",
    "fa-burger",
    "fa-ice-cream",
    "fa-drumstick-bite",
    "fa-mug-hot",
    "fa-fish",
    "fa-pepper-hot",
    "fa-shrimp",
    "fa-wine-glass",
    "fa-cookie",
    "fa-lemon",
    "fa-egg",
    "fa-apple-whole",
    "fa-carrot",
    "fa-bread-slice",
    "fa-cheese",
  ];

  return (
    <div className="auth-full">
      <div className="auth-bg">
        <div className="auth-bg-blob auth-bg-blob-1"></div>
        <div className="auth-bg-blob auth-bg-blob-2"></div>
        <div className="auth-bg-blob auth-bg-blob-3"></div>
        <div className="auth-bg-blob auth-bg-blob-4"></div>
        <div className="auth-bg-grid"></div>
        <div className="auth-bg-particles">
          {particles.map((p) => (
            <span
              key={p.id}
              className="auth-particle"
              style={{
                left: `${p.left}%`,
                top: `${p.top}%`,
                width: p.size,
                height: p.size,
                animationDelay: `${p.delay}s`,
                animationDuration: `${p.duration}s`,
                opacity: p.opacity,
              }}
            />
          ))}
        </div>
        <div className="auth-bg-icons">
          {icons.map((ic, i) => (
            <i
              key={i}
              className={`fa-solid ${ic} auth-bg-ic auth-bg-ic-${i + 1}`}
            ></i>
          ))}
        </div>
        <div className="auth-bg-wave">
          <svg viewBox="0 0 1440 120" preserveAspectRatio="none">
            <path
              d="M0,60 C360,120 720,0 1080,60 C1260,90 1380,80 1440,60 L1440,120 L0,120Z"
              fill="var(--accent)"
              opacity=".03"
            />
            <path
              d="M0,80 C300,40 600,110 900,70 C1100,40 1300,90 1440,80 L1440,120 L0,120Z"
              fill="var(--accent)"
              opacity=".05"
            />
          </svg>
        </div>
        <div className="auth-center">
          <div className="auth-ring">
            <div className="auth-ring-dot auth-ring-dot-1"></div>
            <div className="auth-ring-dot auth-ring-dot-2"></div>
            <div className="auth-ring-dot auth-ring-dot-3"></div>
          </div>
          <div className="auth-card">
            <div className="auth-card-glow"></div>
            <div className="auth-card-logo">
              <i className="fa-solid fa-utensils"></i>
            </div>
            <h2 className="auth-title">Create account</h2>
            <p className="auth-subtitle">Fill in your details to get started</p>
            <form onSubmit={handleSignup} className="auth-form">
              <div className="auth-field auth-field-1">
                <label>Full name</label>
                <div className="auth-input">
                  <i className="fa-solid fa-user"></i>
                  <input
                    type="text"
                    placeholder="John Doe"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                  />
                </div>
              </div>
              <div className="auth-field auth-field-2">
                <label>Email address</label>
                <div className="auth-input">
                  <i className="fa-solid fa-envelope"></i>
                  <input
                    type="email"
                    placeholder="you@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>
              </div>
              <div className="auth-field auth-field-3">
                <label>Password</label>
                <div className="auth-input">
                  <i className="fa-solid fa-lock"></i>
                  <input
                    type="password"
                    placeholder="Min 6 characters"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />
                </div>
              </div>
              <button
                type="submit"
                className="btn-accent btn-block auth-submit-btn"
              >
                <span className="btn-shimmer"></span>
                <i className="fa-solid fa-user-plus"></i>
                <span>Create account</span>
              </button>
            </form>
            <div className="auth-or">
              <span>or</span>
            </div>
            <p className="auth-switch">
              Already have an account? <Link to="/login">Log in</Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Signup;