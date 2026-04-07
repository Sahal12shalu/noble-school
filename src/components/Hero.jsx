import React from 'react';
import { motion } from 'framer-motion';

const Hero = () => {
  return (
    <section id="home" className="hero">
      <div className="hero-bg"></div>
      <div className="container hero-container">
        
        <motion.div 
          className="hero-content"
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <h1 className="hero-title">
            Nurturing Young Minds for a <span className="highlight">Bright Future</span>
          </h1>
          <p className="hero-subtitle">
            A perfect blend of modern education and values
          </p>
          <div className="hero-actions">
            <a href="#admissions" className="btn btn-primary">Discover More</a>
          </div>
        </motion.div>

        <motion.div 
          className="hero-image-container"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
        >
          <div className="hero-blob"></div>
          <img src="/images/hero.png" alt="Happy preschool kid" className="hero-image" />
        </motion.div>

      </div>
    </section>
  );
};

export default Hero;
