import React, { useEffect } from "react";
import './About.css';
import AOS from 'aos';
import 'aos/dist/aos.css';

const About = () => {
  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true
    });
  }, []);

  return (
    <div>
      <div className="about" data-aos="fade-up">
        <div className="wave1">
          <svg
            className="absolute top-0 left-0 w-full"
            viewBox="0 0 1440 80"
            preserveAspectRatio="none"
          >
            <path
              fill="#ffffffff"
              d="M0,32 C360,80 1080,0 1440,48 L1440,0 L0,0 Z"
            />
          </svg>
        </div>
        <h2 className="about-info">ABOUT INFO</h2>
        <p className="about-font1">
          ScoopsoPvt.Ltd. was founded in 2021 by four partners Moosakutty KT, Shaheer U P,
          Favas K T, Nishad U P who are committed to delivering high-quality frozen treats.
          Specializing in premium ice creams and ice products, Scoopso has over 90+ outlets
          in Kerala and the UAE. It is recognized for its commitment to quality, innovation,
          and customer happiness. Scoopso delivers high-quality and refreshing ice cream and
          ice popsicle products to a growing customer base. Their variety of products includes
          kulfi, sipup, etc.
        </p>
      </div>
    </div>
  );
};

export default About;
