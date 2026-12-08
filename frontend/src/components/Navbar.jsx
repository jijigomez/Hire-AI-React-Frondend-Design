




import { ArrowRight } from "lucide-react";

function Navbar() {
  return (
    <header className="navbar">

      <a href="/" className="brand">
        <span className="brand-symbol">H</span>
        <span>
          HireMind <b>AI</b>
        </span>
      </a>

      <nav className="nav-links">
        <a href="#home" className="active">Home</a>
        <a href="#features">Features</a>
        <a href="#pricing">Pricing</a>
        <a href="#about">About</a>
      </nav>

      <div className="nav-actions">
        <a href="/login" className="login-link">
          Login
        </a>

        <a href="/register" className="nav-cta">
          Get Started <ArrowRight size={16} />
        </a>
      </div>

    </header>
  );
}

export default Navbar;



