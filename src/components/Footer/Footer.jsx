import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">
      <div className="container">

        <div className="footer-top">

          <h3>
            Build Trust
            <span>•</span>
            Create Opportunities
            <span>•</span>
            Drive Your Future
          </h3>

        </div>

        <div className="footer-bottom">

          <p>
            © {new Date().getFullYear()}{" "}
            <strong>GearLink</strong>. All rights reserved.
          </p>

        </div>

      </div>
    </footer>
  );
}

export default Footer;