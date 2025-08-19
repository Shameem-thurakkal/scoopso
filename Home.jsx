import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import './Home.css';
import hero from '../assets/LOTUS-BISCOFF-1.png';
 // ✅ Replace with your correct logo path

const Home = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="home">
      

      <div className="homecontainer">
        <div className="home-sec1">
          <span className="main-font">Minimal. Magical. Memorable</span> 
        </div>
        <div className="home-sec2">
          <img className="hero" src={hero} alt="Hero Ice Cream" />
        </div>
      </div>
    </div>
  );
};

export default Home;
