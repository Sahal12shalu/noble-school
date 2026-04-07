import React, { useState } from 'react';
import { motion } from 'framer-motion';

const Enquiry = () => {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    firstName: '', lastName: '', email: '', mobile: '',
    pinCode: '', country: '', state: '', city: '', location: '', captcha: ''
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitted(true);
  };

  return (
    <main className="enquiry-page">
      <div className="container enquiry-container">
        
        {/* Left Side: Information / Steps */}
        <motion.div 
          className="enquiry-info"
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="enquiry-title">Admissions Open – Enquire Now</h1>
          <p className="enquiry-subtitle">Follow these simple steps to join the Noble Creative School Family.</p>
          
          <div className="steps-list">
            {[
              "Fill the School Admission Inquiry Form",
              "We will invite you to the nearest branch",
              "Visit the School for Campus Tour",
              "Join the Noble Creative School Family"
            ].map((step, index) => (
              <motion.div 
                key={index} 
                className="step-card"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 + index * 0.1 }}
              >
                <div className="step-number">{index + 1}</div>
                <div className="step-text">{step}</div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Right Side: Form */}
        <motion.div 
          className="enquiry-form-section"
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <div className="form-card">
            {isSubmitted ? (
              <motion.div 
                className="success-message"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
              >
                <h3>Thank You! 🎉</h3>
                <p>Your enquiry has been submitted successfully. We will get back to you soon.</p>
                <button className="btn btn-primary" onClick={() => setIsSubmitted(false)}>Submit Another</button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="enquiry-form">
                <h2>Inquiry Form</h2>
                
                <div className="form-row">
                  <div className="input-group">
                    <input type="text" name="firstName" required value={formData.firstName} onChange={handleChange} />
                    <label>First Name</label>
                  </div>
                  <div className="input-group">
                    <input type="text" name="lastName" required value={formData.lastName} onChange={handleChange} />
                    <label>Last Name</label>
                  </div>
                </div>

                <div className="form-row">
                  <div className="input-group">
                    <input type="email" name="email" required value={formData.email} onChange={handleChange} />
                    <label>Email</label>
                  </div>
                  <div className="input-group">
                    <input type="tel" name="mobile" required value={formData.mobile} onChange={handleChange} />
                    <label>Mobile Number</label>
                  </div>
                </div>

                <div className="form-row">
                  <div className="input-group">
                    <input type="text" name="pinCode" required value={formData.pinCode} onChange={handleChange} />
                    <label>Pin Code</label>
                  </div>
                  <div className="input-group">
                    <input type="text" name="country" required value={formData.country} onChange={handleChange} />
                    <label>Country</label>
                  </div>
                </div>

                <div className="form-row">
                  <div className="input-group">
                    <input type="text" name="state" required value={formData.state} onChange={handleChange} />
                    <label>State / District</label>
                  </div>
                  <div className="input-group">
                    <input type="text" name="city" required value={formData.city} onChange={handleChange} />
                    <label>City</label>
                  </div>
                </div>

                <div className="input-group">
                  <input type="text" name="location" required value={formData.location} onChange={handleChange} />
                  <label>Location</label>
                </div>

                <div className="input-group captcha-group">
                  <div className="captcha-placeholder">I'm not a robot</div>
                  <input type="checkbox" required />
                </div>

                <button type="submit" className="btn btn-primary submit-btn">Submit Enquiry</button>
              </form>
            )}
          </div>
        </motion.div>
      </div>
    </main>
  );
};

export default Enquiry;
