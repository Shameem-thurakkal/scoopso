import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "./Blog.css";
import img1 from "../assets/logo.png";
import { motion } from "framer-motion";

const videos = [
  { url: "https://www.youtube.com/embed/g31cdvKup6w" },
  { url: "https://www.youtube.com/embed/v1JmrtIG-zw" },
  { url: "https://www.youtube.com/embed/rvULpun051c" },
  { url: "https://www.youtube.com/embed/LCxZOvMUS-Q" },
  { url: "https://www.youtube.com/embed/RuqtYgL4TYs" },
  { url: "https://www.youtube.com/embed/7ynWGCgVs-Y" },
];

const Blog = () => {
 

  return (
    <div className="blog-container">
      
      <h1 className="blog-title">Our Latest Scoops</h1>

      <div className="video-grid">
        {videos.map((video, index) => (
          <motion.div
            className="video-card"
            key={index}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
            viewport={{ once: true }}
          >
            <iframe
              className="video-frame"
              src={video.url}
              title={`YouTube video player ${index}`}
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            ></iframe>
          </motion.div>
        ))}
      </div>

     
    </div>
  );
};

export default Blog;
