// ScoopsoStory.js
import React, { useEffect, useState } from 'react';
import './ScoopsoStory.css';
import { Link } from 'react-router-dom';
import scoopsoImage from '../assets/tender-1.png';
import img1 from '../assets/logo.png';
import AOS from 'aos';
import 'aos/dist/aos.css';

function ScoopsoStory() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [count, setcount] = useState(0);
  const [count1, setcount1] = useState(0);
  const [count2, setcount2] = useState(0);

  useEffect(() => {
    AOS.init({ duration: 1000, once: true });

    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const outletInterval = setInterval(() => {
      setcount((prev) => (prev < 90 ? prev + 1 : prev));
    }, 30);

    const employeeInterval = setInterval(() => {
      setcount1((prev) => (prev < 40 ? prev + 1 : prev));
    }, 40);

    const productInterval = setInterval(() => {
      setcount2((prev) => (prev < 35 ? prev + 1 : prev));
    }, 60);

    return () => {
      clearInterval(outletInterval);
      clearInterval(employeeInterval);
      clearInterval(productInterval);
    };
  }, []);

  return (
    <section className="scoopso-section">
      <div className="scoopso-content" data-aos="fade-left">
        <h1 className="scoopso-heading">A Scoop of Dreams</h1>
        <p className="scoopso-text">
          Founded in 2021 by four passionate visionaries, SCOOPSO began as a simple dream to share a different kind of ice cream experience in India. 
          What started as a single outlet has now grown into a recognized brand with over 90 outlets across India and a presence in the UAE, 
          showing how flavors connect across places.
        </p>
        <p className="scoopso-text">
          From day one, SCOOPSO set itself apart through a focus on thoughtful creation and quality. 
          By offering a colorful range of ice popsicles and quality ice creams, the brand brought something distinct and enjoyable to the market—flavours that delight, surprise, and remind us of simpler times.
        </p>

        <h2 className="scoopso-heading">A Legacy of Flavour</h2>
        <p className="scoopso-text">
          Inspired by the dedication of its founders, SCOOPSO has become more than just an ice cream brand—it’s a journey. 
          One that celebrates playful flavours, rich textures, and experiences that stay with you.
        </p>
        <p className="scoopso-text">
          Every flavour is thoughtfully developed using quality ingredients, with the hope of offering moments that are as meaningful as they are enjoyable. 
          With every bite, SCOOPSO aims to bring moments of happiness, one scoop at a time.
        </p>

        <h2 className="scoopso-heading">OUR MISSION & VISION</h2>
        <p className="scoopso-text">
          Our vision is to provide our customers with the enjoyment and ultimate ice cream experience 
          with premium taste and quality and 
          Our mission is to manufacture international-quality ice cream products at best-in-class pricing 
          and make them available everywhere.
        </p>
      </div>

      <div className="scoopso-image" data-aos="fade-left">
        <img src={scoopsoImage} alt="SCOOPSO Product" />
        <div className="scoopso-counters">
          <div className="counter-box"><h1>{count}+ Outlets</h1> </div>
          <div className="counter-box"><h1>{count1}+ Employees</h1></div>
          <div className="counter-box"><h1>{count2}+ Varieties</h1></div>
        </div>
      </div>

      
    </section>
  );
}

export default ScoopsoStory;
