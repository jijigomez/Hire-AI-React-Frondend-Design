
import { useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Mail,
  Lock,
  Eye,
  EyeOff,
  BrainCircuit,
  Sparkles,
} from "lucide-react";

import "./Login.css";

function Login() {
  const [showPassword, setShowPassword] = useState(false);

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    console.log("Login Details:", formData);

    alert("Login UI is working! Django authentication is next.");
  };

  return (
    <main className="login-page">

      {/* LEFT PANEL */}
      <section className="login-left">

        <Link to="/" className="login-brand">
          <BrainCircuit size={30} />
          <h2>HireMind <span>AI</span></h2>
        </Link>

        <div className="login-left-content">

          <p className="login-eyebrow">
            <Sparkles size={15} />
            INTELLIGENT RECRUITMENT
          </p>

          <h1>
            Welcome
            <br />
            <span>Back.</span>
          </h1>

          <div className="login-red-line"></div>

          <p className="login-description">
            Your intelligent recruitment workspace.
            <br />
            Discover talent. Make smarter decisions.
          </p>

          <div className="login-highlights">
            <div>
              <span>01</span>
              <p>AI-Powered Resume Intelligence</p>
            </div>

            <div>
              <span>02</span>
              <p>Intelligent Candidate Matching</p>
            </div>

            <div>
              <span>03</span>
              <p>Smarter Recruitment Workflows</p>
            </div>
          </div>

        </div>

        <div className="login-left-footer">
          HIREMIND AI / RECRUITMENT INTELLIGENCE
        </div>

      </section>


      {/* RIGHT PANEL */}
      <section className="login-right">

        <div className="login-form-container">

          <Link to="/" className="login-mobile-brand">
            <BrainCircuit size={27} />
            HireMind <span>AI</span>
          </Link>

          <div className="login-heading">

            <p className="login-eyebrow">
              ACCOUNT ACCESS
            </p>

            <h1>Sign In<span>.</span></h1>

            <p>
              Enter your credentials to access your account.
            </p>

          </div>


          <form className="login-form" onSubmit={handleSubmit}>

            {/* EMAIL */}
            <div className="login-field">

              <label>Email Address</label>

              <div className="login-input">
                <Mail size={18} />

                <input
                  type="email"
                  name="email"
                  placeholder="Enter your email address"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />

              </div>

            </div>


            {/* PASSWORD */}
            <div className="login-field">

              <label>Password</label>

              <div className="login-input">

                <Lock size={18} />

                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  placeholder="Enter your password"
                  value={formData.password}
                  onChange={handleChange}
                  required
                />

                <button
                  type="button"
                  className="login-password-toggle"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>

              </div>

            </div>


            {/* OPTIONS */}
            <div className="login-options">

              <label className="remember-me">
                <input type="checkbox" />
                Remember me
              </label>

              <Link to="/forgot-password">
                Forgot password?
              </Link>

            </div>


            {/* LOGIN BUTTON */}
            <button type="submit" className="login-button">
              Sign In
              <ArrowRight size={18} />
            </button>

          </form>


          <div className="login-register">
            Don't have an account?
            <Link to="/register"> Create Account</Link>
          </div>


          <p className="login-bottom-text">
            © 2026 HireMind AI. All rights reserved.
          </p>

        </div>

      </section>

    </main>
  );
}

export default Login;
