import React from 'react';
import { motion } from 'framer-motion';

const programmes = [
  {
    id: 'pg',
    title: 'Playgroup',
    desc: 'Fun-filled interactive learning for toddlers to explore and grow.',
    img: '/images/pg.png'
  },
  {
    id: 'nursery',
    title: 'Nursery',
    desc: 'Building a strong foundation with engaging play-based activities.',
    img: '/images/nursery.png'
  },
  {
    id: 'kg',
    title: 'Kindergarten',
    desc: 'Preparing young minds for school with structured learning.',
    img: '/images/kg.png'
  }
];

const Programmes = () => {
  return (
    <section id="programmes" className="section programmes">
      <div className="container">
        <h2 className="section-heading">Our <span>Programmes</span></h2>
        <p className="section-subheading">Tailored educational stages designed to let your child shine at every step.</p>
        
        <div className="programs-grid">
          {programmes.map((prog, index) => (
            <motion.div 
              key={prog.id}
              className="program-card"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <img src={prog.img} alt={prog.title} className="program-img" />
              <div className="program-content">
                <h3 className="program-title">{prog.title}</h3>
                <p className="feature-desc">{prog.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Programmes;
