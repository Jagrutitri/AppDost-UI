import React from "react";
import "./Footer.css";

function Footer() {
  return (
    <footer className="footer-section">
      <div className="footer-content">
        <h3>AppDost</h3>
        <p>
          Complete IT Solution | Empowering Businesses through Technology.
        </p>

        <div className="footer-socials">
          <a href="#">LinkedIn</a>
          <a href="#">GitHub</a>
          <a href="#">Instagram</a>
        </div>

        <p className="copyright">
          © {new Date().getFullYear()} AppDost. All rights reserved.
        </p>
      </div>
    </footer>
  );
}

export default Footer;
