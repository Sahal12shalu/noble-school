import React from 'react';
import { motion } from 'framer-motion';

const galleryImages = [
  '/images/gallery-1.png',
  '/images/gallery-2.png',
  '/images/classroom.webp',
  '/images/pg.png',
  '/images/nursery.png',
  '/images/kg.png',
];

const Gallery = () => {
  return (
    <section className="section gallery">
      <div className="container">
        <h2 className="section-heading">Our <span>Gallery</span></h2>
        <p className="section-subheading">A glimpse into the joyful learning moments at Noble Creative School.</p>

        <div className="gallery-grid">
          {galleryImages.map((img, index) => (
            <motion.div
              key={index}
              className="gallery-item"
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
            >
              <img src={img} alt={`Gallery ${index + 1}`} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Gallery;
