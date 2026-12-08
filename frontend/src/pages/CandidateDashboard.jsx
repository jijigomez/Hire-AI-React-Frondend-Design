
import "./CandidateDashboard.css";
import { useState } from "react";
import { Link } from "react-router-dom";

import {
  LayoutDashboard,
  FileText,
  BriefcaseBusiness,
  Bookmark,
  UserRound,
  Bell,
  MapPin,
  Clock,
  Upload,
  TrendingUp,
  CheckCircle2,
  ArrowUpRight,
  LogOut,
  Menu,
  X,
  Plus
} from "lucide-react";

function CandidateDashboard() {
  const [menuOpen, setMenuOpen] = useState(false);

  const applications = [
    {
      company: "TechNova Solutions",
      role: "AI Engineer",
      location: "Kochi, Kerala",
      date: "Dec 06, 2026",
      status: "Under Review"
    },
    {
      company: "CloudSphere Technologies",
      role: "Python Developer",
      location: "Trivandrum, Kerala",
      date: "Dec 04, 2026",
      status: "Shortlisted"
    },
    {
      company: "DataVision AI",
      role: "Machine Learning Engineer",
      location: "Bangalore, India",
      date: "Dec 02, 2026",
      status: "Applied"
    }
  ];

  const recommendedJobs = [
    {
      company: "Innovate AI",
      role: "Junior AI Developer",
      location: "Kochi, Kerala",
      type: "Full-time",
      salary: "₹4–6 LPA"
    },
    {
      company: "NextGen Systems",
      role: "Python Developer",
      location: "Remote",
      type: "Remote",
      salary: "₹3–5 LPA"
    }
  ];

  return (
    <div className="candidate-dashboard">

      {/* SIDEBAR */}
      <aside className={`candidate-sidebar ${menuOpen ? "show" : ""}`}>

        <div className="candidate-logo">
          <span className="logo-mark">H</span>
          <span>
            HireMind<span className="logo-red"> AI</span>
          </span>

          <button
            className="mobile-close"
            onClick={() => setMenuOpen(false)}
          >
            <X size={20} />
          </button>
        </div>

        <p className="sidebar-label">WORKSPACE</p>

        <nav className="candidate-nav">

          <Link
            className="active"
            to="/candidate-dashboard"
            onClick={() => setMenuOpen(false)}
          >
            <LayoutDashboard size={19} />
            Dashboard
          </Link>

          <Link
            to="/resume-upload"
            onClick={() => setMenuOpen(false)}
          >
            <FileText size={19} />
            My Resume
          </Link>

          <Link
            to="/jobs"
            onClick={() => setMenuOpen(false)}
          >
            <BriefcaseBusiness size={19} />
            Browse Jobs
          </Link>

          <Link
            to="/saved-jobs"
            onClick={() => setMenuOpen(false)}
          >
            <Bookmark size={19} />
            Saved Jobs
          </Link>

          <Link
            to="/profile"
            onClick={() => setMenuOpen(false)}
          >
            <UserRound size={19} />
            My Profile
          </Link>

        </nav>

        <div className="sidebar-bottom">
          <Link to="/login">
            <LogOut size={18} />
            Sign Out
          </Link>
        </div>

      </aside>

      {/* MAIN CONTENT */}
      <main className="candidate-main">

        {/* TOPBAR */}
        <header className="candidate-topbar">

          <button
            className="mobile-menu"
            onClick={() => setMenuOpen(true)}
          >
            <Menu size={22} />
          </button>

          <div>
            <p className="topbar-label">
              CANDIDATE WORKSPACE
            </p>
            <h2>Dashboard</h2>
          </div>

          <div className="topbar-actions">

            <button className="notification-btn">
              <Bell size={20} />
              <span></span>
            </button>

            <div className="candidate-avatar">JG</div>

          </div>

        </header>

        {/* WELCOME SECTION */}
        <section className="candidate-welcome">

          <div>
            <p className="welcome-tag">
              YOUR CAREER JOURNEY
            </p>

            <h1>Welcome back, Candidate!</h1>

            <p>
              Track your applications, discover opportunities,
              and move closer to your next career goal.
            </p>
          </div>

          <Link to="/jobs" className="browse-jobs-btn">
            Explore Jobs
            <ArrowUpRight size={18} />
          </Link>

        </section>

        {/* CREATE RESUME CARD */}
        <section className="create-resume-card">

          <div className="create-resume-icon">
            <FileText size={28} />
          </div>

          <div className="create-resume-content">

            <span>CAREER PROFILE</span>

            <h2>Build Your Professional Resume</h2>

            <p>
              Create an ATS-friendly resume and let HireMind AI
              help you stand out to recruiters.
            </p>

          </div>

          <Link
            to="/resume-builder"
            className="create-resume-btn"
          >
            <Plus size={18} />
            Create Resume
            <ArrowUpRight size={17} />
          </Link>

        </section>

        {/* STATISTICS */}
        <section className="candidate-stats">

          <div className="candidate-stat-card">
            <div className="stat-icon red-icon">
              <BriefcaseBusiness size={21} />
            </div>

            <p>Total Applications</p>
            <h2>12</h2>
            <span>Jobs you have applied for</span>
          </div>

          <div className="candidate-stat-card">
            <div className="stat-icon green-icon">
              <CheckCircle2 size={21} />
            </div>

            <p>Shortlisted</p>
            <h2>04</h2>
            <span>Applications shortlisted</span>
          </div>

          <div className="candidate-stat-card">
            <div className="stat-icon purple-icon">
              <Bookmark size={21} />
            </div>

            <p>Saved Jobs</p>
            <h2>08</h2>
            <span>Opportunities saved</span>
          </div>

          <div className="candidate-stat-card">
            <div className="stat-icon orange-icon">
              <TrendingUp size={21} />
            </div>

            <p>Profile Strength</p>
            <h2>85%</h2>
            <span>Complete your profile</span>
          </div>

        </section>

        {/* RESUME UPLOAD SECTION */}
        <section className="resume-status-card">

          <div className="resume-icon">
            <FileText size={25} />
          </div>

          <div className="resume-info">

            <h3>Your Resume</h3>

            <p>
              Upload your latest resume to get AI-powered job matches.
            </p>

            <div className="resume-progress">
              <span></span>
            </div>

            <small>Profile completion: 85%</small>

          </div>

          <Link
            to="/resume-upload"
            className="upload-resume-btn"
          >
            <Upload size={17} />
            Upload Resume
          </Link>

        </section>

        {/* RECENT APPLICATIONS */}
        <section className="candidate-section">

          <div className="section-heading">

            <div>
              <p className="section-eyebrow">
                APPLICATION TRACKER
              </p>

              <h2>Recent Applications</h2>
            </div>

            <Link to="/applications">
              View All <ArrowUpRight size={16} />
            </Link>

          </div>

          <div className="application-table">

            <div className="application-table-head">
              <span>COMPANY / ROLE</span>
              <span>LOCATION</span>
              <span>APPLIED DATE</span>
              <span>STATUS</span>
            </div>

            {applications.map((app, index) => (

              <div className="application-row" key={index}>

                <div className="application-company">

                  <div className="company-avatar">
                    {app.company.charAt(0)}
                  </div>

                  <div>
                    <h4>{app.company}</h4>
                    <p>{app.role}</p>
                  </div>

                </div>

                <span className="application-location">
                  <MapPin size={14} />
                  {app.location}
                </span>

                <span className="application-date">
                  {app.date}
                </span>

                <span
                  className={`application-status ${app.status
                    .toLowerCase()
                    .replace(" ", "-")}`}
                >
                  {app.status}
                </span>

              </div>

            ))}

          </div>

        </section>

        {/* RECOMMENDED JOBS */}
        <section className="candidate-section">

          <div className="section-heading">

            <div>
              <p className="section-eyebrow">
                AI-POWERED DISCOVERY
              </p>

              <h2>Recommended Jobs</h2>
            </div>

            <Link to="/jobs">
              Explore All <ArrowUpRight size={16} />
            </Link>

          </div>

          <div className="recommended-jobs">

            {recommendedJobs.map((job, index) => (

              <article
                className="recommended-job-card"
                key={index}
              >

                <div className="recommended-job-top">

                  <div className="company-avatar">
                    {job.company.charAt(0)}
                  </div>

                  <span className="match-label">
                    AI MATCH
                  </span>

                </div>

                <h3>{job.role}</h3>

                <p className="recommended-company">
                  {job.company}
                </p>

                <div className="job-details">

                  <span>
                    <MapPin size={14} />
                    {job.location}
                  </span>

                  <span>
                    <Clock size={14} />
                    {job.type}
                  </span>

                </div>

                <div className="recommended-job-footer">

                  <strong>{job.salary}</strong>

                  <Link to="/jobs">
                    View Job <ArrowUpRight size={15} />
                  </Link>

                </div>

              </article>

            ))}

          </div>

        </section>

        {/* FOOTER */}
        <footer className="candidate-footer">
          © 2026 HireMind AI. All rights reserved.
        </footer>

      </main>

    </div>
  );
}

export default CandidateDashboard;
