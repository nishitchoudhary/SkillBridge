
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';

import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';

import './App.css';

function Home() {
  return (
    <div className="app">

      {/* NAVBAR */}
      <nav className="navbar">
        <Link to="/" className="logo">
          <span className="logo-icon">S</span>
          SkillBridge
        </Link>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#how-it-works">How It Works</a>
        </div>

        <div className="nav-buttons">
          <Link to="/login" className="login-btn">
            Log In
          </Link>

          <Link to="/register" className="signup-btn">
            Get Started
          </Link>
        </div>
      </nav>

      {/* HERO SECTION */}
      <section className="hero" id="home">

        <div className="hero-content">
          <span className="tagline">
            LEARN TOGETHER. GROW TOGETHER.
          </span>

          <h1>
            Share Your Skills.
            <br />
            <span>Learn Something New.</span>
          </h1>

          <p>
            Connect with students who have the skills you want
            to learn and share the knowledge you already have.
            Learning is better when we grow together.
          </p>

          <div className="hero-buttons">
            <Link to="/register" className="primary-btn">
              Explore Skills →
            </Link>

            <Link to="/register" className="secondary-btn">
              Join SkillBridge
            </Link>
          </div>

          <div className="hero-note">
            🤝 A community where everyone has something to teach.
          </div>
        </div>

        {/* LEARNING JOURNEY CARD - NO IMAGE */}
        <div className="hero-visual">

          <div className="hero-card">
            <div className="card-heading">
              ✨ Your Learning Journey
            </div>

            <div className="skill-box">
              <span className="skill-emoji">💻</span>
              <div>
                <h3>Web Development</h3>
                <p>Learn from fellow students</p>
              </div>
            </div>

            <div className="skill-box">
              <span className="skill-emoji">🎨</span>
              <div>
                <h3>UI / UX Design</h3>
                <p>Share your creative skills</p>
              </div>
            </div>

            <div className="skill-box">
              <span className="skill-emoji">🐍</span>
              <div>
                <h3>Python Programming</h3>
                <p>Find your learning partner</p>
              </div>
            </div>

            <div className="card-footer">
              🤝 Skills grow when shared.
            </div>
          </div>

        </div>
      </section>

      {/* ABOUT SECTION */}
      <section className="about" id="about">
        <span className="section-tag">
          ABOUT SKILLBRIDGE
        </span>

        <h2>Everyone has a skill worth sharing.</h2>

        <p>
          SkillBridge helps students exchange knowledge,
          discover new interests and learn directly from
          one another.
        </p>
      </section>

      {/* HOW IT WORKS SECTION */}
      <section className="how-it-works" id="how-it-works">
        <span className="section-tag">
          HOW IT WORKS
        </span>

        <h2>Start learning in three simple steps</h2>

        <div className="steps">

          <div className="step-card">
            <span>01</span>
            <h3>Create Your Profile</h3>
            <p>
              Tell others what you can teach and
              what you want to learn.
            </p>
          </div>

          <div className="step-card">
            <span>02</span>
            <h3>Find Your Match</h3>
            <p>
              Discover students who have skills
              that match your interests.
            </p>
          </div>

          <div className="step-card">
            <span>03</span>
            <h3>Exchange Skills</h3>
            <p>
              Connect, share knowledge and
              grow together.
            </p>
          </div>

        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <h3>SkillBridge</h3>
        <p>Learn together. Grow together.</p>
        <p>© 2026 SkillBridge. All rights reserved.</p>
      </footer>

    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/dashboard" element={<Dashboard />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
