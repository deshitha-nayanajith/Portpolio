import React, { useState } from 'react';
import { FiSend } from 'react-icons/fi';
import { useTranslation } from 'react-i18next';
import './ContactForm.css';

const ContactForm = () => {
  const [status, setStatus] = useState('');
  const { t } = useTranslation();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus(t('contact.sending'));
    
    // Using Web3Forms for email sending without a backend
    const formData = new FormData(e.target);
    
    // Web3Forms Access Keys are public routing keys and are safe to include directly in frontend code.
    formData.append("access_key", "4a0ba3e3-9c91-4a6b-a9f6-7d04430f3a3c");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData
      });
      
      const data = await response.json();
      
      if (data.success) {
        setStatus(t('contact.success'));
        e.target.reset();
      } else {
        console.error("Web3Forms API Error:", data);
        setStatus(t('contact.error'));
      }
    } catch (error) {
      console.error("Network/Fetch Error:", error);
      setStatus(t('contact.networkError'));
    }
  };

  return (
    <section id="contact" className="section">
      <div className="container contact-container">
        <div className="section-header-group">
          <span className="section-eyebrow">{t('contact.eyebrow')}</span>
          <h2 className="section-title">{t('contact.title')}</h2>
        </div>
        <p className="contact-desc">
          {t('contact.desc')}
        </p>
        
        <form className="contact-form glass" onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="name">{t('contact.name')}</label>
            <input type="text" id="name" name="name" required placeholder={t('contact.namePlaceholder')} />
          </div>
          
          <div className="form-group">
            <label htmlFor="email">{t('contact.email')}</label>
            <input type="email" id="email" name="email" required placeholder={t('contact.emailPlaceholder')} />
          </div>
          
          <div className="form-group">
            <label htmlFor="message">{t('contact.message')}</label>
            <textarea id="message" name="message" rows="5" required placeholder={t('contact.messagePlaceholder')}></textarea>
          </div>
          
          <button type="submit" className="btn btn-primary submit-btn">
            {t('contact.send')} <FiSend />
          </button>
          
          {status && <p className={`status-message ${status.includes(t('contact.success')) ? 'success' : 'error'}`}>{status}</p>}
        </form>
      </div>
    </section>
  );
};

export default ContactForm;
