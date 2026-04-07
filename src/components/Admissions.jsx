import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const Admissions = () => {
  return (
    <section id="admissions" className="section">
      <motion.div 
        className="container admissions"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <h2 className="section-heading">Admissions <span>Open</span></h2>
        <p className="admissions-desc">
          Enroll your child today to give them the best start in life with our innovative Hauna Preschool system.
        </p>
        <Link to="/admissions" className="btn" style={{ background: 'white', color: 'var(--color-primary)' }}>
          Enquire Now
        </Link>
      </motion.div>
    </section>
  );
};

export default Admissions;

