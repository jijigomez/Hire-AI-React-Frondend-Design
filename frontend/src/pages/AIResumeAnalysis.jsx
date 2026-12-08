
import { useState } from "react";
import {
  BrainCircuit,
  FileText,
  Upload,
  Search,
  CheckCircle2,
  XCircle,
  Sparkles,
  Target,
  BriefcaseBusiness,
  UserRound,
  LoaderCircle
} from "lucide-react";

import "./AIResumeAnalysis.css";

function AIResumeAnalysis() {
  const [resume, setResume] = useState(null);
  const [jobTitle, setJobTitle] = useState("");
  const [jobDescription, setJobDescription] = useState("");
  const [candidateName, setCandidateName] = useState("");
  const [analyzing, setAnalyzing] = useState(false);
  const [result, setResult] = useState(null);

  const handleAnalyze = (e) => {
    e.preventDefault();

    if (!resume || !jobDescription.trim()) {
      alert("Please upload a resume and enter a job description.");
      return;
    }

    // Temporary frontend demonstration.
    // Replace this with a Django API request for real AI analysis.
    setAnalyzing(true);
    setResult(null);

    setTimeout(() => {
      setResult({
        score: 87,
        experience: "2 Years",
        matchedSkills: ["Python", "Django", "Machine Learning", "SQL"],
        missingSkills: ["Docker", "AWS", "LangChain"],
        summary:
          "The candidate demonstrates relevant Python and machine learning experience. The resume appears aligned with the technical requirements, but additional cloud and deployment experience may be useful."
      });

      setAnalyzing(false);
    }, 1500);
  };

  return (
    <div className="ai-analysis-page">

      <aside className="analysis-sidebar">
        <div className="analysis-logo">
          <span>H</span> HireMind <b>AI</b>
        </div>

        <p>RECRUITER WORKSPACE</p>
        <a href="/recruiter-dashboard">Dashboard</a>
        <a href="/jobs">Job Management</a>
        <a href="/candidates">Candidate Ranking</a>
        <a href="/resume-analysis" className="active">AI Resume Analysis</a>

        <div className="analysis-sidebar-bottom">
          <a href="/login">Sign Out</a>
        </div>
      </aside>

      <main className="analysis-main">

        <header className="analysis-header">
          <div>
            <span>INTELLIGENT CANDIDATE SCREENING</span>
            <h1>AI Resume Analysis</h1>
            <p>Evaluate resume relevance against job requirements.</p>
          </div>

          <div className="analysis-header-icon">
            <BrainCircuit size={28} />
          </div>
        </header>

        <section className="analysis-intro">
          <Sparkles size={25} />
          <div>
            <h2>Make smarter recruitment decisions.</h2>
            <p>
              Upload a candidate resume and compare it with a job description
              to generate a structured screening report.
            </p>
          </div>
        </section>

        <form className="analysis-form" onSubmit={handleAnalyze}>

          <div className="analysis-form-heading">
            <h2>Candidate Information</h2>
            <span>STEP 01 / INPUT</span>
          </div>

          <div className="analysis-input-group">
            <label><UserRound size={15} /> Candidate Name</label>
            <input
              type="text"
              placeholder="Enter candidate name"
              value={candidateName}
              onChange={(e) => setCandidateName(e.target.value)}
            />
          </div>

          <div className="analysis-input-group">
            <label><BriefcaseBusiness size={15} /> Job Position</label>
            <input
              type="text"
              placeholder="e.g. AI Engineer"
              value={jobTitle}
              onChange={(e) => setJobTitle(e.target.value)}
            />
          </div>

          <div className="analysis-input-group">
            <label><FileText size={15} /> Candidate Resume</label>

            <label className="resume-upload-area">
              <Upload size={25} />
              <strong>{resume ? resume.name : "Upload Resume"}</strong>
              <span>PDF or DOCX format</span>
              <input
                type="file"
                accept=".pdf,.docx"
                onChange={(e) => {
                  setResume(e.target.files?.[0] || null);
                  setResult(null);
                }}
              />
            </label>
          </div>

          <div className="analysis-input-group">
            <label><FileText size={15} /> Job Description</label>
            <textarea
              rows="7"
              placeholder="Paste the complete job description here..."
              value={jobDescription}
              onChange={(e) => setJobDescription(e.target.value)}
            />
          </div>

          <button
            type="submit"
            className="run-analysis-btn"
            disabled={analyzing}
          >
            {analyzing ? (
              <>
                <LoaderCircle className="analysis-spinner" size={18} />
                Analyzing Resume...
              </>
            ) : (
              <>
                <BrainCircuit size={18} />
                Run AI Analysis
              </>
            )}
          </button>

        </form>

        {result && (
          <section className="analysis-results">

            <div className="analysis-result-heading">
              <div>
                <span>STEP 02 / RESULTS</span>
                <h2>Analysis Report</h2>
                <p>
                  {candidateName || "Candidate"} · {jobTitle || "Job Position"}
                </p>
              </div>
              <CheckCircle2 size={27} />
            </div>

            <div className="analysis-score-card">
              <div>
                <span>OVERALL MATCH SCORE</span>
                <h2>{result.score}%</h2>
                <p>Illustrative demo score — not calculated from the uploaded file.</p>
              </div>

              <div className="analysis-score-circle">
                <strong>{result.score}%</strong>
                <span>Match</span>
              </div>
            </div>

            <div className="analysis-result-grid">
              <div className="analysis-result-card">
                <div className="result-card-title">
                  <CheckCircle2 size={18} />
                  <h3>Matched Skills</h3>
                </div>
                {result.matchedSkills.map(skill => (
                  <div className="skill-result matched" key={skill}>
                    <CheckCircle2 size={15} /> {skill}
                  </div>
                ))}
              </div>

              <div className="analysis-result-card">
                <div className="result-card-title missing-title">
                  <XCircle size={18} />
                  <h3>Skills to Review</h3>
                </div>
                {result.missingSkills.map(skill => (
                  <div className="skill-result missing" key={skill}>
                    <XCircle size={15} /> {skill}
                  </div>
                ))}
              </div>
            </div>

            <div className="analysis-result-card analysis-summary">
              <div className="result-card-title">
                <Target size={18} />
                <h3>AI Screening Summary</h3>
              </div>
              <p>{result.summary}</p>
              <div className="experience-result">
                <BriefcaseBusiness size={17} />
                Experience indicated in demo: <strong>{result.experience}</strong>
              </div>
            </div>

            <p className="analysis-disclaimer">
              This is a frontend demonstration with sample results. Real resume
              extraction, skill matching, and scoring require backend integration.
              Review candidates fairly and do not use the score as the sole hiring criterion.
            </p>

          </section>
        )}

      </main>
    </div>
  );
}

export default AIResumeAnalysis;
