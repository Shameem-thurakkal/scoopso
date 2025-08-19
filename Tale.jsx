import React, { useEffect } from 'react';
import './Tale.css';
import AOS from 'aos';
import 'aos/dist/aos.css';

function Tale() {
  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
    });
  }, []);

  return (
    <div className="tale-container" data-aos="fade-left">
      <h1 className="tale-title">
        Taste the Sweetness of Freshness with <span className="highlight">SCOOPSO</span>
      </h1>
      {/* <h2 className="tale-subtitle">A Scoop of Dreams, A Legacy of Flavour</h2> */}
      <p className="tale-text">
        Welcome to the world of <strong>SCOOPSO</strong>—where every scoop tells a story and every bite is a journey.
        Born from a dream to redefine indulgence, SCOOPSO has grown from a humble beginning in 2021 into a vibrant brand
        with over 90 outlets across India and a growing presence in the UAE.
      </p>
      <p className="tale-text">
        At <strong>SCOOPSO</strong>, we believe that ice cream is not just a dessert—it's an emotion. We handpick the finest ingredients—
        from sun-ripened fruits to velvety dairy—and craft each creation with artisanal precision.
        The result? An unforgettable dance of rich textures and bold, innovative flavours that surprise and delight.
      </p>
    </div>
  );
}

export default Tale;
