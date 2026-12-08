
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  FileText,
  User,
  GraduationCap,
  Briefcase,
  Code,
  Download,
  ArrowLeft,
  Plus,
  Trash2
} from "lucide-react";
import "./ResumeBuilder.css";

function ResumeBuilder() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    location: "",
    role: "",
    summary: "",
    skills: "",
    education: "",
    experience: ""
  });

  const [saved, setSaved] = useState(false);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleDownload = () => {
    window.print();
  };

  return (
    <div className="resume-builder">

      <header className="builder-header">
        <button onClick={() => navigate("/candidate-dashboard")}>
          <ArrowLeft size={18} /> Back
        </button>

        <h2>Resume Builder</h2>

        <button className="download-btn" onClick={handleDownload}>
          <Download size={17} /> Download PDF
        </button>
      </header>

      <div className="builder-container">

        <section className="builder-form">

          <div className="builder-title">
            <FileText size={28} />
            <div>
              <h1>Create Your Resume</h1>
              <p>Build your professional profile with HireMind AI.</p>
            </div>
          </div>

          {/* PERSONAL DETAILS */}
          <div className="form-section">
            <h3><User size={19} /> Personal Information</h3>

            <input name="name" placeholder="Full Name"
              value={form.name} onChange={handleChange} />

            <input name="email" placeholder="Email Address"
              value={form.email} onChange={handleChange} />

            <input name="phone" placeholder="Phone Number"
              value={form.phone} onChange={handleChange} />

            <input name="location" placeholder="Location"
              value={form.location} onChange={handleChange} />

            <input name="role" placeholder="Professional Title"
              value={form.role} onChange={handleChange} />
          </div>

          {/* SUMMARY */}
          <div className="form-section">
            <h3><Briefcase size={19} /> Professional Summary</h3>

            <textarea
              name="summary"
              placeholder="Write a short professional summary..."
              value={form.summary}
              onChange={handleChange}
            />
          </div>

          {/* SKILLS */}
          <div className="form-section">
            <h3><Code size={19} /> Technical Skills</h3>

            <textarea
              name="skills"
              placeholder="Python, Machine Learning, Django, React..."
              value={form.skills}
              onChange={handleChange}
            />
          </div>

          {/* EDUCATION */}
          <div className="form-section">
            <h3><GraduationCap size={19} /> Education</h3>

            <textarea
              name="education"
              placeholder="Degree, Institution, Graduation Year..."
              value={form.education}
              onChange={handleChange}
            />
          </div>

          {/* EXPERIENCE */}
          <div className="form-section">
            <h3><Briefcase size={19} /> Work Experience</h3>

            <textarea
              name="experience"
              placeholder="Job Title, Company, Responsibilities..."
              value={form.experience}
              onChange={handleChange}
            />
          </div>

          <button
            className="save-resume-btn"
            onClick={() => setSaved(true)}
          >
            Save Resume
          </button>

          {saved && <p className="saved-message">Resume details saved in this page session!</p>}

        </section>

        {/* LIVE PREVIEW */}
        <section className="resume-preview" id="resume-preview">

          <div className="preview-label">
            <span>LIVE PREVIEW</span>
          </div>

          <div className="resume-paper">

            <h1>{form.name || "Your Name"}</h1>
            <h3>{form.role || "Professional Title"}</h3>

            <p className="contact-info">
              {form.email} {form.phone && ` | ${form.phone}`}
              {form.location && ` | ${form.location}`}
            </p>

            <hr />

            <h2>PROFILE</h2>
            <p>{form.summary || "Your professional summary will appear here."}</p>

            <h2>TECHNICAL SKILLS</h2>
            <p>{form.skills || "Your technical skills will appear here."}</p>

            <h2>EDUCATION</h2>
            <p>{form.education || "Your education details will appear here."}</p>

            <h2>EXPERIENCE</h2>
            <p>{form.experience || "Your work experience will appear here."}</p>

          </div>
        </section>

      </div>
    </div>
  );
}

export default ResumeBuilder;
