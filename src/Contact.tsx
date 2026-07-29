import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, CheckCircle } from 'lucide-react';
import './Contact.css';

export const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    
    if (!formData.name || !formData.email || !formData.message) {
      setError('Please fill in all required fields.');
      return;
    }

    setIsSubmitting(true);
    
    // Simulate API request
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      setFormData({ name: '', email: '', subject: '', message: '' });
    }, 1500);
  };

  return (
    <section className="section" id="contact">
      <h2 className="section-title">Get In Touch</h2>
      
      <div className="contact-container">
        {/* Contact Info */}
        <div className="contact-info glass-card">
          <h3>Let's collaborate on your next project.</h3>
          <p>
            Whether you want to hire me, collaborate on a project, or just say hello, feel free to reach out. I'll get back to you as soon as possible.
          </p>

          <div className="info-list">
            <div className="info-item">
              <div className="info-icon-wrapper">
                <Mail size={18} />
              </div>
              <div>
                <div className="info-label">Email</div>
                <a href="mailto:aarshjpatel@gmail.com" className="info-value">aarshjpatel@gmail.com</a>
              </div>
            </div>

            <div className="info-item">
              <div className="info-icon-wrapper">
                <Phone size={18} />
              </div>
              <div>
                <div className="info-label">Phone</div>
                <a href="tel:+917874725576" className="info-value">+91 7874725576</a>
              </div>
            </div>

            <div className="info-item">
              <div className="info-icon-wrapper">
                <MapPin size={18} />
              </div>
              <div>
                <div className="info-label">Location</div>
                <div className="info-value">Ahmedabad, India</div>
              </div>
            </div>
          </div>
        </div>

        {/* Contact Form */}
        <div className="contact-form-wrapper glass-card">
          {isSubmitted ? (
            <div className="success-state">
              <CheckCircle size={48} className="success-icon" />
              <h3>Message Sent!</h3>
              <p>Thank you for reaching out, Aarsh will get back to you shortly.</p>
              <button className="btn btn-primary" onClick={() => setIsSubmitted(false)}>
                Send another message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="contact-form">
              {error && <div className="form-error">{error}</div>}
              
              <div className="form-group">
                <label htmlFor="name">Name *</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Your Name"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="email">Email *</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="name@example.com"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="subject">Subject</label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="What's this about?"
                />
              </div>

              <div className="form-group">
                <label htmlFor="message">Message *</label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows={5}
                  placeholder="Your message details..."
                  required
                ></textarea>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="btn btn-primary submit-btn"
              >
                {isSubmitting ? 'Sending...' : 'Send Message'}
                <Send size={16} />
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
};
