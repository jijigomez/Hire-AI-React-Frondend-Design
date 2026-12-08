
import { BrowserRouter, Routes, Route } from "react-router-dom";
import JobManagement from "./pages/JobManagement";
import LandingPage from "./pages/LandingPage";
import Login from "./pages/Login";
import RegisterPage from "./pages/RegisterPage";
import RecruiterDashboard from "./pages/RecruiterDashboard";
import CandidateDashboard from "./pages/CandidateDashboard";
import "./App.css";
import CandidateRanking from "./pages/CandidateRanking";
import AIResumeAnalysis from "./pages/AIResumeAnalysis";
import ResumeBuilder from "./pages/ResumeBuilder";
import ResumeUpload from "./pages/ResumeUpload";
function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/recruiter-dashboard" element={<RecruiterDashboard />} />
        <Route path="/jobs" element={<JobManagement />} />
        <Route path="/candidate-dashboard" element={<CandidateDashboard />} />
        <Route path="/candidates" element={<CandidateRanking />} />
<Route path="/resume-analysis" element={<AIResumeAnalysis />} />
<Route path="/resume-builder" element={<ResumeBuilder />} />
<Route path="/resume-upload" element={<ResumeUpload />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
