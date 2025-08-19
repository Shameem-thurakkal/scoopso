import React from "react";
import "./Footer.css";
import logofoot from "../assets/logo1.jpg";
import facebook from "../assets/facebook.png";
import inste from "../assets/instagram.png";
import whatsapp from "../assets/whatsapp.png";

const Footer = () => {
  return (
    <div className="footer-wrapper">
      <div className="footer-top">

      
      {/* SVG Wave */}
<div className="footer-wave-container">
  <svg
  className="nabeel-wave"
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 1440 320"
    preserveAspectRatio="none"
  >
    <path

      fill="white"
      d="M0,160 C480,280 960,40 1440,160 L1440,320 L0,320 Z"
    />
  </svg>
</div>
</div>


      {/* Main Footer */}
      <div className="footer-content">
        {/* About */}
        <div className="footer-section">
          <img className="footer-logo" src={logofoot} alt="logo" />
          <p className="about-text">
            Through dedication and consistent hard work, we have successfully
            expanded to over <b>90 outlets across India</b>. In 2024, we proudly
            marked a major milestone by entering the <b>international market</b>{" "}
            — beginning exports and launching our franchise operations in the
            UAE.
          </p>
        </div>

        {/* Quick Links */}
        <div className="footer-section">
          <h3>Quick Links</h3>
          <a href="/">Home</a>
          <a href="/scoopsostory">Our Journey</a>
          <a href="/stores">Stores</a>
          <a href="/career">Career</a>
          <a href="/blog">Blog</a>
        </div>

        {/* Services */}
        <div className="footer-section-a">
          <h3>Services</h3>
          <a>Our Products</a>
          <a >Franchise</a>
          <a >Exports</a>
          <a className="atag" href="/contact">Contact</a>
        </div>

        {/* Contact */}
        <div className="footer-section">
          <h3>Contact</h3>
          <p>
            Scoopso, Kootil, Mankada,
            <br /> Malappuram, Kerala-679324
          </p>
          <p>Email: scoopsoicecreams@gmail.com</p>
          <p>Phone: +91 9526369524</p>
          <div className="social-links">
            <a href="https://www.facebook.com/Scoopso.in/">
              <img src={facebook} alt="Facebook" />
            </a>
            <a href="https://www.instagram.com/scoopso_ice/?hl=en">
              <img src={inste} alt="Instagram" />
            </a>
            <a href="https://api.whatsapp.com/send?phone=919526369524">
              <img src={whatsapp} alt="Whatsapp" />
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="footer-bottom">
        <p>© 2025 Scoopso Ice Creams. All Rights Reserved.</p>
      </div>
    </div>
  );
};

export default Footer;
