import React from 'react';
import { motion } from 'framer-motion';

const About = () => {
  return (
    <section id="about" className="section about">
      <div className="container about-container">
        
        <motion.div 
          className="about-image"
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <img src="/images/about.png" alt="About Noble Creative School" />
          <div className="about-decor"></div>
        </motion.div>

        <motion.div 
          className="about-content"
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <h2 className="section-heading" style={{ textAlign: 'left' }}>About <span>Noble Creative School</span></h2>
          <p className="about-desc">
            A school that combines modern education with strong moral and cultural values, ensuring holistic child development. At Noble Creative School, we deeply believe that early childhood education is the foundation of a bright future.
          </p>
          <p className="about-desc">
            We offer engaging, creative, and student-centered methodologies that make learning a joyful experience. Let your child grow in a supportive, loving, and safe environment.
          </p>
          <a href="#admissions" className="btn btn-secondary">Learn More</a>
        </motion.div>

      </div>
    </section>
  );
};

export default About;
