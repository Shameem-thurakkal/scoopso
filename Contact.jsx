import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import './Contact.css';
import img1 from '../assets/logo.png'; // Logo path

const Contact = () => {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false); // ✅ Define isScrolled

  // ✅ Scroll handler for navbar
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50); // Adjust threshold if needed
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const { name, email, message } = form;

    const encodedMsg = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\nMessage: ${message}`
    );

    const whatsappNumber = '919605269524';

    window.open(`https://wa.me/${whatsappNumber}?text=${encodedMsg}`, '_blank');

    setSubmitted(true);
    setForm({ name: '', email: '', message: '' });
  };

  return (
    <div className="contact-page">
      {/* ✅ Navbar with scroll class */}
      <div className={`nav1 contact-nav ${isScrolled ? 'scrolled' : ''}`}>
        <div className="navcontainer">
          <div className="navdiv1">
            <Link to="/"><button className="navhome">HOME</button></Link>
            <Link to="/Scoopsostory"><button className="navjourney">OUR JOURNEY</button></Link>
            <Link to="/Stores"><button className="navoutlets">OUTLETS</button></Link>
          </div>
          <div className="navdiv2">
            <img className="logoimg" src={img1} alt="Logo" />
          </div>
          <div className="navdiv3">
            <Link to="/career"><button className="navcareer">CAREER</button></Link>
            <Link to="/blog"><button className="navblog">BLOG</button></Link>
            <Link to="/contact"><button className="navcontact">CONTACT US</button></Link>
          </div>
        </div>
      </div>

      {/* ✅ Contact Section */}
      <div className="contact-container">
        {/* Info Section */}
        <div className="contact-info">
          <h2>Contact Us</h2>
          <p>We'd love to hear from you! Fill out the form or reach us using the details below.</p>
          <div className="contact-details">
            <p><strong>Email:</strong> scoopsoicecreams@gmail.com</p>
            <p><strong>Phone:</strong> +91 9526369524</p>
            <p><strong>Address:</strong> Scoopso, Kootil, Mankada, Malappuram, Kerala-679324</p>
          </div>
         
        </div>

        {/* Form Section */}
        <form className="contact-form" onSubmit={handleSubmit}>
          <h3>Send us a message on WhatsApp</h3>
          <input
            type="text"
            name="name"
            placeholder="Your Name"
            value={form.name}
            onChange={handleChange}
            required
          />
          <input
            type="email"
            name="email"
            placeholder="Your Email"
            value={form.email}
            onChange={handleChange}
            required
          />
          <textarea
            name="message"
            placeholder="Your Message"
            value={form.message}
            onChange={handleChange}
            required
            rows={5}
          />
          <button type="submit">Send Message</button>
          {submitted && (
            <p className="contact-success">WhatsApp chat opened. We'll be in touch!</p>
          )}
        </form>
      </div>

      {/* Bottom SVG */}
      
    </div>
  );
};

export default Contact;
