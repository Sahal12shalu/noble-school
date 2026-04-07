import React from 'react';
import { FaFacebookF, FaTwitter, FaInstagram, FaYoutube } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          
          <div className="footer-brand">
            <div className="logo-container footer-logo">
              <div className="logo-text">
                Noble Creative
                <span>School</span>
              </div>
            </div>
            <p className="footer-desc">
              A perfect blend of modern education and values. Nurturing young minds for a bright future.
            </p>
            <div className="social-links">
              <a href="#" className="social-icon"><FaFacebookF /></a>
              <a href="#" className="social-icon"><FaTwitter /></a>
              <a href="#" className="social-icon"><FaInstagram /></a>
              <a href="#" className="social-icon"><FaYoutube /></a>
            </div>
          </div>

          <div className="footer-links-col">
            <h4 className="footer-title">Quick Links</h4>
            <ul className="footer-links">
              <li><a href="/">Home</a></li>
              <li><a href="/#about">About Us</a></li>
              <li><a href="/#programmes">Programmes</a></li>
              <li><a href="/admissions">Admissions</a></li>
              <li><a href="/#location">Locate Us</a></li>
            </ul>
          </div>

          <div className="footer-links-col">
            <h4 className="footer-title">Programmes</h4>
            <ul className="footer-links">
              <li><a href="#">Playgroup</a></li>
              <li><a href="#">Nursery</a></li>
              <li><a href="#">Kindergarten</a></li>
            </ul>
          </div>

          <div className="footer-links-col">
            <h4 className="footer-title">Contact</h4>
            <ul className="footer-links">
              <li>Bandiyod, Kerala 671324</li>
              <li>+91 91887 13951</li>
              <li>info@noblecreativeschool.com</li>
            </ul>
          </div>

        </div>

        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} Noble Creative School. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
