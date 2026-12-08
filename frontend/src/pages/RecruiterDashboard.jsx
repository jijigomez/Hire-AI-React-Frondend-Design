
import { useState } from "react";
import { Link } from "react-router-dom";
import {
  LayoutDashboard,
  BriefcaseBusiness,
  Users,
  FileText,
  BrainCircuit,
  Settings,
  LogOut,
  Search,
  Bell,
  Plus,
  ArrowUpRight,
  TrendingUp,
  UserCheck,
  Clock,
  Menu,
  X,
  MoreHorizontal,
} from "lucide-react";

import "./RecruiterDashboard.css";

const candidates = [
  {
    name: "Arun Kumar",
    role: "Python Developer",
    experience: "3 Years",
    score: 94,
    status: "Shortlisted",
    initials: "AK",
  },
  {
    name: "Meera Nair",
    role: "Machine Learning Engineer",
    experience: "2 Years",
    score: 89,
    status: "Under Review",
    initials: "MN",
  },
  {
    name: "Rahul Thomas",
    role: "Data Scientist",
    experience: "4 Years",
    score: 85,
    status: "Shortlisted",
    initials: "RT",
  },
  {
    name: "Anjali Menon",
    role: "Frontend Developer",
    experience: "2 Years",
    score: 78,
    status: "Pending",
    initials: "AM",
  },
];

function RecruiterDashboard() {
  const [activeMenu, setActiveMenu] = useState("Dashboard");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const menuItems = [
    { name: "Dashboard", icon: LayoutDashboard },
    { name: "Job Management", icon: BriefcaseBusiness },
    { name: "Candidates", icon: Users },
    { name: "Resume Analysis", icon: BrainCircuit },
    { name: "Applications", icon: FileText },
    { name: "Settings", icon: Settings },
  ];

  const stats = [
    {
      title: "Active Jobs",
      value: "12",
      change: "+2 this month",
      icon: BriefcaseBusiness,
    },
    {
      title: "Total Applicants",
      value: "248",
      change: "+18% this month",
      icon: Users,
    },
    {
      title: "Shortlisted",
      value: "64",
      change: "+12 this month",
      icon: UserCheck,
    },
    {
      title: "Pending Review",
      value: "32",
      change: "Needs attention",
      icon: Clock,
    },
  ];

  return (
    <main className="recruiter-dashboard">

      {/* MOBILE OVERLAY */}
      {sidebarOpen && (
        <div
          className="sidebar-overlay"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* SIDEBAR */}
      <aside className={`dashboard-sidebar ${sidebarOpen ? "open" : ""}`}>

        <div className="dashboard-brand">
          <BrainCircuit size={29} />
          <h2>HireMind <span>AI</span></h2>

          <button
            className="sidebar-close"
            onClick={() => setSidebarOpen(false)}
          >
            <X size={20} />
          </button>
        </div>

        <div className="sidebar-label">
          WORKSPACE
        </div>

        <nav className="sidebar-menu">

          {menuItems.map((item) => {
            const Icon = item.icon;

            return (
              <button
                key={item.name}
                className={`sidebar-item ${
                  activeMenu === item.name ? "active" : ""
                }`}
                onClick={() => {
                  setActiveMenu(item.name);
                  setSidebarOpen(false);
                }}
              >
                <Icon size={19} />
                <span>{item.name}</span>
              </button>
            );
          })}

        </nav>

        <div className="sidebar-bottom">

          <div className="sidebar-profile">
            <div className="profile-avatar">JD</div>

            <div>
              <h4>John Doe</h4>
              <p>Recruiter</p>
            </div>

          </div>

          <Link to="/login" className="sidebar-logout">
            <LogOut size={18} />
            Sign Out
          </Link>

        </div>

      </aside>


      {/* MAIN CONTENT */}
      <section className="dashboard-main">

        {/* TOPBAR */}
        <header className="dashboard-topbar">

          <div className="topbar-left">

            <button
              className="mobile-menu-button"
              onClick={() => setSidebarOpen(true)}
            >
              <Menu size={22} />
            </button>

            <div>
              <p className="topbar-label">RECRUITER WORKSPACE</p>
              <h1>{activeMenu}</h1>
            </div>

          </div>

          <div className="topbar-actions">

            <button className="topbar-icon">
              <Search size={19} />
            </button>

            <button className="topbar-icon notification-button">
              <Bell size={19} />
              <span></span>
            </button>

            <div className="topbar-avatar">JD</div>

          </div>

        </header>


        {/* DASHBOARD CONTENT */}
        <div className="dashboard-content">

          <div className="dashboard-welcome">

            <div>
              <h2>Welcome back, John 👋</h2>
              <p>Here's what's happening with your recruitment today.</p>
            </div>

            <button className="create-job-button">
              <Plus size={18} />
              Create Job
            </button>

          </div>


          {/* STAT CARDS */}
          <div className="dashboard-stats">

            {stats.map((stat) => {
              const Icon = stat.icon;

              return (
                <div className="stat-card" key={stat.title}>

                  <div className="stat-card-top">
                    <div className="stat-icon">
                      <Icon size={21} />
                    </div>

                    <button className="stat-more">
                      <MoreHorizontal size={20} />
                    </button>
                  </div>

                  <p>{stat.title}</p>

                  <h2>{stat.value}</h2>

                  <span className="stat-change">
                    <TrendingUp size={14} />
                    {stat.change}
                  </span>

                </div>
              );
            })}

          </div>


          {/* CONTENT GRID */}
          <div className="dashboard-grid">

            {/* CANDIDATES */}
            <section className="dashboard-panel candidates-panel">

              <div className="panel-header">
                <div>
                  <h3>Recent Candidates</h3>
                  <p>Latest candidate applications</p>
                </div>

                <button className="view-all-button">
                  View All <ArrowUpRight size={16} />
                </button>
              </div>

              <div className="candidate-table-wrapper">

                <table className="candidate-table">

                  <thead>
                    <tr>
                      <th>Candidate</th>
                      <th>Experience</th>
                      <th>AI Match</th>
                      <th>Status</th>
                    </tr>
                  </thead>

                  <tbody>

                    {candidates.map((candidate) => (
                      <tr key={candidate.name}>

                        <td>
                          <div className="candidate-info">
                            <div className="candidate-avatar">
                              {candidate.initials}
                            </div>

                            <div>
                              <h4>{candidate.name}</h4>
                              <p>{candidate.role}</p>
                            </div>
                          </div>
                        </td>

                        <td>{candidate.experience}</td>

                        <td>
                          <span className="match-score">
                            {candidate.score}%
                          </span>
                        </td>

                        <td>
                          <span
                            className={`candidate-status ${
                              candidate.status
                                .toLowerCase()
                                .replace(" ", "-")
                            }`}
                          >
                            {candidate.status}
                          </span>
                        </td>

                      </tr>
                    ))}

                  </tbody>

                </table>

              </div>

            </section>


            {/* AI INSIGHTS */}
            <section className="dashboard-panel ai-panel">

              <div className="ai-panel-heading">
                <div className="ai-icon">
                  <BrainCircuit size={24} />
                </div>

                <span>AI INTELLIGENCE</span>
              </div>

              <h3>Recruitment Insights</h3>

              <p>
                Your recruitment workspace has candidates awaiting
                review. Explore AI-generated matching insights
                before making hiring decisions.
              </p>

              <div className="ai-insight-item">
                <div>
                  <span className="insight-dot"></span>
                  <span>Pending candidate reviews</span>
                </div>
                <strong>32</strong>
              </div>

              <div className="ai-insight-item">
                <div>
                  <span className="insight-dot"></span>
                  <span>Shortlisted candidates</span>
                </div>
                <strong>64</strong>
              </div>

              <button className="ai-analysis-button">
                Explore AI Analysis
                <ArrowUpRight size={17} />
              </button>

            </section>

          </div>


          {/* JOBS */}
          <section className="dashboard-panel jobs-panel">

            <div className="panel-header">

              <div>
                <h3>Active Job Postings</h3>
                <p>Manage your current recruitment openings</p>
              </div>

              <button className="view-all-button">
                View All <ArrowUpRight size={16} />
              </button>

            </div>

            <div className="jobs-grid">

              <div className="job-card">
                <div className="job-card-heading">
                  <div className="job-icon">PY</div>
                  <span className="job-active">Active</span>
                </div>

                <h4>Python Developer</h4>
                <p>Technology · Full Time</p>

                <div className="job-card-footer">
                  <span>24 Applicants</span>
                  <ArrowUpRight size={17} />
                </div>
              </div>


              <div className="job-card">
                <div className="job-card-heading">
                  <div className="job-icon">ML</div>
                  <span className="job-active">Active</span>
                </div>

                <h4>ML Engineer</h4>
                <p>Artificial Intelligence · Full Time</p>

                <div className="job-card-footer">
                  <span>18 Applicants</span>
                  <ArrowUpRight size={17} />
                </div>
              </div>


              <div className="job-card">
                <div className="job-card-heading">
                  <div className="job-icon">DS</div>
                  <span className="job-active">Active</span>
                </div>

                <h4>Data Scientist</h4>
                <p>Analytics · Full Time</p>

                <div className="job-card-footer">
                  <span>31 Applicants</span>
                  <ArrowUpRight size={17} />
                </div>
              </div>

            </div>

          </section>

          <footer className="dashboard-footer">
            © 2026 HireMind AI. Intelligent Recruitment Platform.
          </footer>

        </div>

      </section>

    </main>
  );
}

export default RecruiterDashboard;
