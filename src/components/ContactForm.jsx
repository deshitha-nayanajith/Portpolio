import React, { useState } from 'react';
import { FiSend } from 'react-icons/fi';
import './ContactForm.css';

const ContactForm = () => {
  const [status, setStatus] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('Sending...');
    
    // Using Web3Forms for email sending without a backend
    const formData = new FormData(e.target);
    
    // IMPORTANT: Replace the access_key below with your own from web3forms.com
    formData.append("access_key", "YOUR_ACCESS_KEY_HERE");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData
      });
      
      const data = await response.json();
      
      if (data.success) {
        setStatus('Message sent successfully!');
        e.target.reset();
      } else {
        setStatus('Something went wrong. Please try again.');
      }
    } catch (error) {
      console.error(error);
      setStatus('Failed to send. Please check your connection.');
    }
  };

  return (
    <section id="contact" className="section">
      <div className="container contact-container">
        <h2 className="section-title">Get In Touch</h2>
        <p className="contact-desc">
          I'm currently looking for new opportunities. Whether you have a question or just want to say hi, 
          I'll try my best to get back to you!
        </p>
        
        <form className="contact-form glass" onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="name">Name</label>
            <input type="text" id="name" name="name" required placeholder="John Doe" />
          </div>
          
          <div className="form-group">
            <label htmlFor="email">Email</label>
            <input type="email" id="email" name="email" required placeholder="john@example.com" />
          </div>
          
          <div className="form-group">
            <label htmlFor="message">Message</label>
            <textarea id="message" name="message" rows="5" required placeholder="Hello! I'd like to discuss..."></textarea>
          </div>
          
          <button type="submit" className="btn btn-primary submit-btn">
            Send Message <FiSend />
          </button>
          
          {status && <p className={`status-message ${status.includes('success') ? 'success' : 'error'}`}>{status}</p>}
        </form>
      </div>
    </section>
  );
};

export default ContactForm;
