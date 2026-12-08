
import { useState } from "react";
import {
  Search,
  Filter,
  Trophy,
  MapPin,
  BriefcaseBusiness,
  Eye,
  ArrowUpDown,
  Download,
  TrendingUp
} from "lucide-react";

import "./CandidateRanking.css";

function CandidateRanking() {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [sortOrder, setSortOrder] = useState("high");

  const [candidates] = useState([
    {
      id: 1,
      name: "Ananya Menon",
      role: "AI Engineer",
      email: "ananya@example.com",
      location: "Kochi, Kerala",
      experience: "2 Years",
      skills: ["Python", "Machine Learning", "NLP"],
      score: 96,
      status: "Shortlisted"
    },
    {
      id: 2,
      name: "Rahul Nair",
      role: "Python Developer",
      email: "rahul@example.com",
      location: "Trivandrum, Kerala",
      experience: "3 Years",
      skills: ["Python", "Django", "SQL"],
      score: 91,
      status: "Shortlisted"
    },
    {
      id: 3,
      name: "Meera Thomas",
      role: "Data Scientist",
      email: "meera@example.com",
      location: "Bangalore, India",
      experience: "2 Years",
      skills: ["Python", "TensorFlow", "Data Science"],
      score: 85,
      status: "Under Review"
    },
    {
      id: 4,
      name: "Arjun Kumar",
      role: "ML Engineer",
      email: "arjun@example.com",
      location: "Kochi, Kerala",
      experience: "1 Year",
      skills: ["Python", "Scikit-learn", "Pandas"],
      score: 78,
      status: "Under Review"
    },
    {
      id: 5,
      name: "Neha Joseph",
      role: "Junior Developer",
      email: "neha@example.com",
      location: "Remote",
      experience: "Fresher",
      skills: ["Python", "HTML", "JavaScript"],
      score: 68,
      status: "Applied"
    }
  ]);

  const filteredCandidates = candidates
    .filter((candidate) => {
      const matchesSearch =
        candidate.name.toLowerCase().includes(search.toLowerCase()) ||
        candidate.role.toLowerCase().includes(search.toLowerCase()) ||
        candidate.skills.join(" ").toLowerCase().includes(search.toLowerCase());

      const matchesFilter =
        filter === "All" || candidate.status === filter;

      return matchesSearch && matchesFilter;
    })
    .sort((a, b) =>
      sortOrder === "high" ? b.score - a.score : a.score - b.score
    );

  const getScoreClass = (score) => {
    if (score >= 90) return "excellent";
    if (score >= 75) return "good";
    return "average";
  };

  return (
    <div className="ranking-page">

      <aside className="ranking-sidebar">
        <div className="ranking-logo">
          <span>H</span>
          HireMind <b>AI</b>
        </div>

        <p className="ranking-menu-label">RECRUITER WORKSPACE</p>

        <a href="/recruiter-dashboard">Dashboard</a>
        <a href="/jobs">Job Management</a>
        <a href="/candidates" className="active">Candidate Ranking</a>
        <a href="/resume-analysis">AI Resume Analysis</a>

        <div className="ranking-sidebar-bottom">
          <a href="/login">Sign Out</a>
        </div>
      </aside>

      <main className="ranking-main">

        <header className="ranking-header">
          <div>
            <p>AI RECRUITMENT INTELLIGENCE</p>
            <h1>Candidate Ranking</h1>
          </div>

          <button className="ranking-export-btn" onClick={() => window.print()}>
            <Download size={16} /> Export / Print
          </button>
        </header>

        <section className="ranking-welcome">
          <div>
            <span>AI-POWERED SHORTLISTING</span>
            <h2>Find your strongest candidates.</h2>
            <p>
              Compare applicants using resume relevance, skills,
              and experience. Review the ranking before making
              recruitment decisions.
            </p>
          </div>
          <Trophy size={65} />
        </section>

        <section className="ranking-stats">
          <div>
            <span>Total Candidates</span>
            <h2>{candidates.length}</h2>
          </div>
          <div>
            <span>Shortlisted</span>
            <h2>{candidates.filter(c => c.status === "Shortlisted").length}</h2>
          </div>
          <div>
            <span>Average Match</span>
            <h2>
              {Math.round(
                candidates.reduce((sum, c) => sum + c.score, 0) /
                candidates.length
              )}%
            </h2>
          </div>
          <div>
            <span>Top Match</span>
            <h2>{Math.max(...candidates.map(c => c.score))}%</h2>
          </div>
        </section>

        <section className="ranking-list-section">
          <div className="ranking-section-heading">
            <div>
              <p>APPLICANT EVALUATION</p>
              <h2>Ranked Candidates</h2>
            </div>
            <span>{filteredCandidates.length} candidates found</span>
          </div>

          <div className="ranking-controls">
            <div className="ranking-search">
              <Search size={17} />
              <input
                type="text"
                placeholder="Search name, role or skills..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>

            <div className="ranking-filter">
              <Filter size={16} />
              <select value={filter} onChange={(e) => setFilter(e.target.value)}>
                <option value="All">All Status</option>
                <option value="Shortlisted">Shortlisted</option>
                <option value="Under Review">Under Review</option>
                <option value="Applied">Applied</option>
              </select>
            </div>

            <button
              className="ranking-sort"
              onClick={() => setSortOrder(sortOrder === "high" ? "low" : "high")}
            >
              <ArrowUpDown size={16} />
              {sortOrder === "high" ? "Highest Match" : "Lowest Match"}
            </button>
          </div>

          <div className="candidate-ranking-list">
            {filteredCandidates.map((candidate, index) => (
              <article className="ranking-candidate-card" key={candidate.id}>

                <div className="ranking-position">
                  {index === 0 ? (
                    <Trophy size={21} />
                  ) : (
                    `#${index + 1}`
                  )}
                </div>

                <div className="ranking-person">
                  <div className="ranking-avatar">
                    {candidate.name.charAt(0)}
                  </div>
                  <div>
                    <h3>{candidate.name}</h3>
                    <p>{candidate.email}</p>
                    <span>{candidate.role}</span>
                  </div>
                </div>

                <div className="ranking-candidate-details">
                  <span><MapPin size={14} /> {candidate.location}</span>
                  <span><BriefcaseBusiness size={14} /> {candidate.experience}</span>
                </div>

                <div className="ranking-skills">
                  {candidate.skills.map(skill => (
                    <span key={skill}>{skill}</span>
                  ))}
                </div>

                <div className="ranking-score">
                  <strong className={getScoreClass(candidate.score)}>
                    {candidate.score}%
                  </strong>
                  <span>Match Score</span>
                </div>

                <div className="ranking-status">
                  <span className={candidate.status.toLowerCase().replace(" ", "-")}>
                    {candidate.status}
                  </span>
                </div>

                <a
                  href={`/resume-analysis?candidate=${candidate.id}`}
                  className="ranking-view-btn"
                  title="View analysis"
                >
                  <Eye size={18} />
                </a>

              </article>
            ))}

            {filteredCandidates.length === 0 && (
              <div className="ranking-empty">
                No candidates found. Try another search.
              </div>
            )}
          </div>
        </section>

        <footer className="ranking-footer">
          <TrendingUp size={15} />
          AI scores are preliminary screening indicators, not final hiring decisions.
        </footer>

      </main>
    </div>
  );
}

export default CandidateRanking;
