
import { useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  User,
  Mail,
  Lock,
  Building2,
  Eye,
  EyeOff,
  BriefcaseBusiness,
  BrainCircuit,
} from "lucide-react";

import "./RegisterPage.css";

function RegisterPage() {
  const [showPassword, setShowPassword] = useState(false);

  const [formData, setFormData] = useState({
    full_name: "",
    username: "",
    email: "",
    password: "",
    role: "candidate",
    company_name: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    console.log("Registration Data:", formData);

    alert("Registration form is working!");
  };

  return (
    <main className="register-page">

      {/* LEFT PANEL */}
      <section className="register-left">

        <Link to="/" className="register-brand">
          <BrainCircuit size={30} />
          <h2>HireMind <span>AI</span></h2>
        </Link>

        <div className="register-left-content">

          <p className="register-eyebrow">
            INTELLIGENT RECRUITMENT
          </p>

          <h1>
            Build Better Teams.
            <br />
            Hire <span>Smarter.</span>
          </h1>

          <div className="register-red-line"></div>

          <p className="register-description">
            Discover talent. Understand potential.
            <br />
            Transform the way recruitment works.
          </p>

          <div className="register-benefits">
            <p><span>01</span> AI-Powered Resume Analysis</p>
            <p><span>02</span> Intelligent Candidate Matching</p>
            <p><span>03</span> Smarter Hiring Decisions</p>
          </div>

        </div>

        <div className="register-left-footer">
          HIREMIND AI / RECRUITMENT INTELLIGENCE
        </div>

      </section>


      {/* RIGHT PANEL */}
      <section className="register-right">

        <div className="register-form-container">

          <Link to="/" className="register-mobile-brand">
            <BrainCircuit size={27} />
            HireMind <span>AI</span>
          </Link>

          <div className="register-heading">

            <p className="register-eyebrow">
              GET STARTED
            </p>

            <h1>Create Account<span>.</span></h1>

            <p>
              Join HireMind AI and experience intelligent recruitment.
            </p>

          </div>


          <form className="register-form" onSubmit={handleSubmit}>

            {/* Full Name */}
            <div className="register-field">
              <label>Full Name</label>

              <div className="register-input">
                <User size={18} />

                <input
                  type="text"
                  name="full_name"
                  placeholder="Enter your full name"
                  value={formData.full_name}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>


            {/* Username */}
            <div className="register-field">
              <label>Username</label>

              <div className="register-input">
                <User size={18} />

                <input
                  type="text"
                  name="username"
                  placeholder="Choose a username"
                  value={formData.username}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>


            {/* Email */}
            <div className="register-field">
              <label>Email Address</label>

              <div className="register-input">
                <Mail size={18} />

                <input
                  type="email"
                  name="email"
                  placeholder="Enter your email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>


            {/* Role Selection */}
            <div className="register-field">
              <label>Register As</label>

              <div className="register-role-options">

                <button
                  type="button"
                  className={`register-role ${
                    formData.role === "candidate" ? "active" : ""
                  }`}
                  onClick={() =>
                    setFormData({ ...formData, role: "candidate" })
                  }
                >
                  <User size={18} />
                  Candidate
                </button>

                <button
                  type="button"
                  className={`register-role ${
                    formData.role === "recruiter" ? "active" : ""
                  }`}
                  onClick={() =>
                    setFormData({ ...formData, role: "recruiter" })
                  }
                >
                  <BriefcaseBusiness size={18} />
                  Recruiter
                </button>

              </div>
            </div>


            {/* Company Name */}
            {formData.role === "recruiter" && (
              <div className="register-field">
                <label>Company Name</label>

                <div className="register-input">
                  <Building2 size={18} />

                  <input
                    type="text"
                    name="company_name"
                    placeholder="Enter company name"
                    value={formData.company_name}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>
            )}


            {/* Password */}
            <div className="register-field">
              <label>Password</label>

              <div className="register-input">
                <Lock size={18} />

                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  placeholder="Minimum 8 characters"
                  value={formData.password}
                  onChange={handleChange}
                  minLength={8}
                  required
                />

                <button
                  type="button"
                  className="password-toggle"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>

              </div>
            </div>


            {/* Submit */}
            <button type="submit" className="register-button">
              Create Account
              <ArrowRight size={18} />
            </button>

          </form>


          <div className="register-login">
            Already have an account?
            <Link to="/login"> Sign In</Link>
          </div>

          <p className="register-bottom-text">
            © 2026 HireMind AI. All rights reserved.
          </p>

        </div>

      </section>

    </main>
  );
}

export default RegisterPage;
