import React, { useEffect } from 'react';
import '../index.css'; // Make sure this path is correct
import { Link } from 'react-router-dom';

const Footer = () => {
  useEffect(() => {
    // Smooth scrolling for internal links
    const handleAnchorClick = (e) => {
      const href = e.currentTarget.getAttribute('href');
      const target = document.querySelector('href');
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    };

    const anchors = document.querySelectorAll('a[href^="#"]');
    anchors.forEach(anchor => {
      anchor.addEventListener('click', handleAnchorClick);
    });

    // Intersection Observer for fade-in effects
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
    );

    document.querySelectorAll('.fade-in, .fade-in-up').forEach(el => observer.observe(el));

    return () => {
      anchors.forEach(anchor => {
        anchor.removeEventListener('click', handleAnchorClick);
      });
    };
  }, []);

  return (
    <footer id="contact" className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-section">
            <h3>वैदिक विधान</h3>
            <p>
              आपकी सभी धार्मिक आवश्यकताओं के लिए विश्वसनीय और प्रामाणिक सेवा प्रदाता।
              हमारे साथ जुड़ें और अपने जीवन में आध्यात्मिकता को महसूस करें।
            </p>
            <div className="social-links">
              <a href="#"><i className="fab fa-facebook"></i></a>
              <a href="#"><i className="fab fa-twitter"></i></a>
              <a href="#"><i className="fab fa-instagram"></i></a>
              <a href="#"><i className="fab fa-youtube"></i></a>
            </div>
          </div>

          <div className="footer-section">
            <h3>संपर्क जानकारी</h3>
            <p><i className="fas fa-phone"></i> +91 9876543210</p>
            <p><i className="fas fa-envelope"></i> info@vaidikvidhan.com</p>
            <p><i className="fas fa-map-marker-alt"></i> नई दिल्ली, भारत</p>
          </div>

          <div className="footer-section">
            <h3>सेवाएं</h3>
            <p><Link to="/service">गृह प्रवेश पूजा</Link></p>
            <p><Link to="/service">विवाह संस्कार</Link></p>
            <p><Link to="/service">हवन यज्ञ</Link></p>
            <p><Link to="/service">त्योहारी पूजा</Link></p>
          </div>

          <div className="footer-section">
            <h3>महत्वपूर्ण लिंक</h3>
            <p><Link to="/about">हमारे बारे में</Link></p>
            <p><Link to="/service">सेवाएं</Link></p>
            <p><Link to="/booking">बुकिंग</Link></p>
            <p><Link to="/">नियम व शर्तें</Link></p>
            <p><Link to="/">प्राइवेसी पॉलिसी</Link></p>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; 2024 वैदिक विधान। सभी अधिकार सुरक्षित।</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
