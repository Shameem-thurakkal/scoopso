import React, { useState, useEffect } from "react";
import './Stores.css';
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

import store from '../assets/855391367463c2fbf3aa9ceb5376f9189068d451.jpg';
import store2 from '../assets/store2.jpg';
import store3 from '../assets/store3.jpg';
import store4 from '../assets/store4.jpg';
import store5 from '../assets/store5.jpg';
import store6 from '../assets/store6.jpg';
import store7 from '../assets/store7.jpg';
import img1 from '../assets/logo.png';

const Stores = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const Items = [
    { img: store, location: "BANGALORE" },
    { img: store2, location: "MANGALORE" },
    { img: store3, location: "BHATKAL" },
    { img: store4, location: "KASARAGODE" },
    { img: store5, location: "UDUPPI" },
    { img: store6, location: "THIRUVANANTHAPURAM" },
    { img: store7, location: "KANNUR" },
  ];

  return (
    <div className="store">
      <div className="store-main">
        {Items.map((item, index) => (
          <motion.div
            className="stores"
            key={index}
            initial={{ opacity: 0, filter: "blur(8px)" }}
            whileInView={{ opacity: 1, filter: "blur(0px)" }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            <img className="store-img" src={item.img} alt={`Store ${index + 1}`} />
            <p className="font">{item.location}</p>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default Stores;
