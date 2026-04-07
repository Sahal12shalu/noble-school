import React from 'react';
import { motion } from 'framer-motion';
import { FaGraduationCap, FaChalkboardTeacher, FaShieldAlt, FaLightbulb } from 'react-icons/fa';

const features = [
  {
    id: 1,
    title: "Holistic Learning",
    desc: "Comprehensive development covering mind, body, and spirit.",
    icon: <FaGraduationCap />,
    color: "#8C52FF", // Primary
    shape: "50%" // Circle
  },
  {
    id: 2,
    title: "Expert Educators",
    desc: "Experienced and passionate teachers who care.",
    icon: <FaChalkboardTeacher />,
    color: "#FF914D", // Secondary
    shape: "30%" // Rounded square
  },
  {
    id: 3,
    title: "Safe & Secure",
    desc: "A secure environment prioritizing child safety.",
    icon: <FaShieldAlt />,
    color: "#FFDE59", // Tertiary
    shape: "50% 10% 50% 10% / 10% 50% 10% 50%" // Leaf shape
  },
  {
    id: 4,
    title: "Innovative Learning",
    desc: "Modern techniques and engaging activities.",
    icon: <FaLightbulb />,
    color: "#38B6FF", // Quaternary
    shape: "20% 50%" // tilted
  }
];

const WhyChoose = () => {
  return (
    <section className="section why-choose">
      <div className="container">
        <h2 className="section-heading">Why Choose <span>Us?</span></h2>
        <p className="section-subheading">We provide an excellent learning environment that nurtures your child's curiosity and potential.</p>
        
        <div className="features-grid">
          <div className="dashed-line"></div>
          
          {features.map((feature, index) => (
            <motion.div 
              key={feature.id}
              className="feature-card"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <div 
                className="feature-icon-wrapper" 
                style={{ backgroundColor: feature.color, borderRadius: feature.shape }}
              >
                {feature.icon}
              </div>
              <h3 className="feature-title">{feature.title}</h3>
              <p className="feature-desc">{feature.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChoose;
