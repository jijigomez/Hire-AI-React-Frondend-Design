
import Navbar from "../components/Navbar.jsx";

import {
  ArrowRight,
  Play,
  Users,
  Target,
  BrainCircuit,
  FileSearch,
  Building2,
  Zap,
  CheckCircle2
} from "lucide-react";

function LandingPage() {
  return (
    <main className="landing-page">

      {/* HERO SECTION */}
      <section className="hero" id="home">

        <Navbar />

        <div className="hero-content">

          {/* LEFT CONTENT */}
          <div className="hero-copy">

            <div className="hero-badge">
              <BrainCircuit size={16} />
              <span>AI-POWERED RECRUITMENT PLATFORM</span>
            </div>

            <h1>
              Hire Smarter.
              <br />
              <span>Think Beyond.</span>
            </h1>

            <p>
              Transform recruitment with intelligent AI.
              Analyze resumes, discover top talent, and make
              smarter hiring decisions — all in one platform.
            </p>

            <div className="hero-buttons">

              <a href="/register" className="btn-primary">
                Get Started
                <ArrowRight size={18} />
              </a>

              <a href="#features" className="btn-secondary">
                <Play size={17} />
                Explore Platform
              </a>

            </div>

            <div className="hero-stats">

              <div>
                <Users size={20} />
                <span>Smart Candidate Matching</span>
              </div>

              <div>
                <Target size={20} />
                <span>AI Resume Analysis</span>
              </div>

            </div>

          </div>

          {/* RIGHT DASHBOARD PREVIEW */}
          <div className="hero-visual">

            <div className="visual-glow"></div>

            <div className="dashboard-preview">

              <div className="preview-header">

                <div>
                  <span className="preview-label">
                    HIREMIND INTELLIGENCE
                  </span>

                  <h3>Recruitment Overview</h3>
                </div>

                <BrainCircuit size={28} />

              </div>

              {/* CANDIDATES */}
              <div className="preview-card">

                <div className="preview-icon">
                  <Users size={22} />
                </div>

                <div>
                  <span>Total Candidates</span>
                  <h2>1,248</h2>
                </div>

              </div>

              {/* RESUMES */}
              <div className="preview-card">

                <div className="preview-icon">
                  <FileSearch size={22} />
                </div>

                <div>
                  <span>Resumes Analyzed</span>
                  <h2>856</h2>
                </div>

              </div>

              {/* AI SCORE */}
              <div className="match-card">

                <div className="match-top">
                  <span>AI MATCH SCORE</span>
                  <Zap size={19} />
                </div>

                <div className="match-score">
                  94%
                </div>

                <div className="match-progress">
                  <div></div>
                </div>

                <p>
                  Excellent candidate match
                </p>

              </div>

            </div>

          </div>

        </div>

      </section>

      {/* FEATURES SECTION */}
      <section className="features" id="features">

        <div className="section-heading">

          <span>INTELLIGENT HIRING</span>

          <h2>
            Recruitment, Reimagined.
          </h2>

          <p>
            Everything you need to discover, evaluate,
            and hire the right talent with AI.
          </p>

        </div>

        <div className="feature-grid">

          <div className="feature-card">

            <FileSearch size={28} />

            <h3>Resume Intelligence</h3>

            <p>
              Extract candidate information and analyze
              resumes automatically.
            </p>

          </div>

          <div className="feature-card">

            <BrainCircuit size={28} />

            <h3>AI Candidate Matching</h3>

            <p>
              Compare candidate skills and experience
              against job requirements.
            </p>

          </div>

          <div className="feature-card">

            <Building2 size={28} />

            <h3>Recruiter Dashboard</h3>

            <p>
              Manage job openings, candidates, and
              recruitment activities in one place.
            </p>

          </div>

        </div>

      </section>

      {/* HOW IT WORKS */}
      <section className="features how-it-works">

        <div className="section-heading">

          <span>SIMPLE WORKFLOW</span>

          <h2>How HireMind Works</h2>

          <p>
            A smarter hiring journey in three simple steps.
          </p>

        </div>

        <div className="feature-grid">

          <div className="feature-card">
            <span className="step-number">01</span>
            <h3>Upload Resumes</h3>
            <p>
              Upload candidate resumes in PDF or DOCX format.
            </p>
          </div>

          <div className="feature-card">
            <span className="step-number">02</span>
            <h3>AI Analysis</h3>
            <p>
              Analyze skills, experience, and job
              description compatibility.
            </p>
          </div>

          <div className="feature-card">
            <span className="step-number">03</span>
            <h3>Smart Shortlisting</h3>
            <p>
              Review ranked candidates and make
              informed hiring decisions.
            </p>
          </div>

        </div>

      </section>

      {/* CTA SECTION */}
      <section className="cta-section">

        <div className="cta-content">

          <CheckCircle2 size={35} />

          <h2>
            Ready to Transform Your Hiring?
          </h2>

          <p>
            Experience intelligent recruitment with HireMind AI.
          </p>

          <a href="/register" className="btn-primary">
            Start Hiring
            <ArrowRight size={18} />
          </a>

        </div>

      </section>

      {/* FOOTER */}
      <footer className="landing-footer">

        <h3>HireMind AI</h3>

        <p>
          Intelligence behind every great hire.
        </p>

        <span>
          © 2026 HireMind AI. All rights reserved.
        </span>

      </footer>

    </main>
  );
}

export default LandingPage;
