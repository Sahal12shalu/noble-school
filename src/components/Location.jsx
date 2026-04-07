import React from 'react';
import { motion } from 'framer-motion';
import { FaMapMarkerAlt, FaPhoneAlt, FaClock } from 'react-icons/fa';

const Location = () => {
  return (
    <section id="location" className="section location">
      <div className="container">
        <h2 className="section-heading">Locate <span>Us</span></h2>
        
        <div className="location-container">
          <motion.div 
            className="location-info"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <div className="loc-item">
              <FaMapMarkerAlt className="loc-icon" />
              <div className="loc-text">
                <h4>Address</h4>
                <p>Noble Creative School<br/>Dharmathadka Rd, Shakthi Nagar, Bandiyod, Mangalpady, Kerala 671324</p>
                <p style={{marginTop: '5px', fontWeight: 'bold'}}>Areas served: Bandiyod</p>
              </div>
            </div>

            <div className="loc-item">
              <FaPhoneAlt className="loc-icon" style={{ color: 'var(--color-primary)' }} />
              <div className="loc-text">
                <h4>Phone</h4>
                <p>+91 91887 13951</p>
              </div>
            </div>

            <div className="loc-item">
              <FaClock className="loc-icon" style={{ color: 'var(--color-tertiary)' }} />
              <div className="loc-text">
                <h4>Working Hours</h4>
                <p>Open – Closes at 3:30 PM</p>
              </div>
            </div>

            <a href="tel:+919188713951" className="btn btn-primary" style={{ marginTop: '20px', alignSelf: 'flex-start' }}>
              Call Now
            </a>
          </motion.div>

          <motion.div 
            className="map-container"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15555.23432123!2d74.93123!3d12.71234!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ba35f4e!2sBandiyod!5e0!3m2!1sen!2sin!4v1611234567890!5m2!1sen!2sin" 
              width="100%" 
              height="100%" 
              style={{ border: 0 }} 
              allowFullScreen="" 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
              title="School Location Map"
            ></iframe>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Location;
