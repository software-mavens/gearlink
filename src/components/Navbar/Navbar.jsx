import "./Navbar.css";
import logo from "../../assets/logo.png";

function Navbar() {
  return (
    <header className="navbar">
      <div className="container navbar-container">

      <a href="#hero" className="navbar-logo">
        <img src={logo} alt="GearLink Logo" />
        <h2>
          <span className="logo-dark">Gear</span>
          <span className="logo-blue">Link</span>
        </h2>
      </a>

      <a href="#waitlist" className="navbar-btn">
          Join waitlist
      </a>

      </div>
    </header>
  );
}

export default Navbar;