import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaStar, FaChevronLeft, FaChevronRight } from 'react-icons/fa';

const reviews = [
  {
    id: 1,
    author: "Aleema Rahmath",
    text: "A perfect school for modern education and Islamic values – Noble Creative School truly cares for every child."
  },
  {
    id: 2,
    author: "Sumayya",
    text: "Highly recommend Noble Creative School for its Hauna Preschool system and child-friendly approach."
  },
  {
    id: 3,
    author: "Aboobaker Kumbla",
    text: "Noble Creative School Bandiyod is an excellent place for young kids to learn and grow."
  }
];

const Reviews = () => {
  const [current, setCurrent] = useState(0);

  const nextReview = () => {
    setCurrent(current === reviews.length - 1 ? 0 : current + 1);
  };

  const prevReview = () => {
    setCurrent(current === 0 ? reviews.length - 1 : current - 1);
  };

  useEffect(() => {
    const timer = setInterval(() => {
      nextReview();
    }, 5000);
    return () => clearInterval(timer);
  }, [current]);

  return (
    <section className="section reviews">
      <div className="container">
        <h2 className="section-heading">What Parents <span>Say</span></h2>
        
        <div className="reviews-slider">
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              className="review-card"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.3 }}
            >
              <div className="stars">
                {[...Array(5)].map((_, i) => (
                  <FaStar key={i} />
                ))}
              </div>
              <p className="review-text">"{reviews[current].text}"</p>
              <h4 className="review-author">- {reviews[current].author}</h4>
            </motion.div>
          </AnimatePresence>
          
          <div className="slider-controls">
            <button className="slider-btn" onClick={prevReview}>
              <FaChevronLeft />
            </button>
            <button className="slider-btn" onClick={nextReview}>
              <FaChevronRight />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Reviews;
