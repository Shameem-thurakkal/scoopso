import React, { useState, useEffect } from "react";
import './Nav.css';
import { Link } from "react-router-dom";
import img1 from '../assets/logo.png';

const Nav = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  return (
    <>
      <div className={`nav1 ${isScrolled ? "scrolled" : ""}`}>
        <div className="navcontainer">
          <div className="navdiv1">
            <Link to="/"><button className="navhome">HOME</button></Link>
            <Link to="/Scoopsostory"><button className="navjourney">OUR JOURNEY</button></Link>
            <Link to="/Stores"><button className="navoutlets">OUTLETS</button></Link>
          </div>
          <div className="navdiv2">
            <img className="logoimg" src={img1} alt="Logo" />
            <div className={`hamburger ${isMobileMenuOpen ? 'active' : ''}`} onClick={toggleMobileMenu}>
            <span></span>
            <span></span>
            <span></span>
          </div>
          </div>
          <div className="navdiv3">
            <Link to="/career"><button className="navcareer">CAREER</button></Link>
            <Link to="/blog"><button className="navblog">BLOG</button></Link>
            <Link to="/contact"><button className="navcontact">CONTACT US</button></Link>
          </div>
         
        </div>
      </div>
      
      {/* Mobile Menu Overlay */}
      <div className={`mobile-menu ${isMobileMenuOpen ? 'active' : ''}`}>
        <button className="close-menu" onClick={closeMobileMenu}>×</button>
        <Link className="link" to="/" onClick={closeMobileMenu}><button>HOME</button></Link>
        <Link to="/Scoopsostory" onClick={closeMobileMenu}><button>OUR JOURNEY</button></Link>
        <Link to="/Stores" onClick={closeMobileMenu}><button>OUTLETS</button></Link>
        <Link to="/career" onClick={closeMobileMenu}><button>CAREER</button></Link>
        <Link to="/blog" onClick={closeMobileMenu}><button>BLOG</button></Link>
        <Link to="/contact" onClick={closeMobileMenu}><button>CONTACT US</button></Link>
      </div>
    </>
  );
};

export default Nav;
