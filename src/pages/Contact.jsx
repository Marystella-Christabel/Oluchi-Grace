import { motion } from 'framer-motion';
import { Phone, Mail, MapPin, Instagram, Facebook, Twitter, Send } from 'lucide-react';

const Contact = () => {
    return (
        <div className="contact-page">
            <section className="contact-hero">
                <div className="container contact-hero-inner">
                    <h1 className="contact-hero-title">Get in <span className="text-green">Touch</span></h1>
                    <p className="contact-hero-sub">
                        Have questions or want to place a custom order? Reach out to us.
                    </p>
                </div>
            </section>

            <section className="contact-main">
                <div className="container">
                    <div className="contact-grid">
                        {/* Contact Info */}
                        <div className="contact-info">
                            <div>
                                <h2 className="contact-info-title">Contact Information</h2>
                                <div className="contact-info-items">
                                    <div className="contact-info-row">
                                        <div className="contact-info-icon">
                                            <Phone size={24} />
                                        </div>
                                        <div>
                                            <h4 className="contact-info-label">Phone Number</h4>
                                            <p className="contact-info-value">+234 800 123 4567</p>
                                            <p className="contact-info-value">+234 900 123 4567</p>
                                        </div>
                                    </div>
                                    <div className="contact-info-row">
                                        <div className="contact-info-icon">
                                            <Mail size={24} />
                                        </div>
                                        <div>
                                            <h4 className="contact-info-label">Email Address</h4>
                                            <p className="contact-info-value">contact@oluchigrace.com</p>
                                            <p className="contact-info-value">sales@oluchigrace.com</p>
                                        </div>
                                    </div>
                                    <div className="contact-info-row">
                                        <div className="contact-info-icon">
                                            <MapPin size={24} />
                                        </div>
                                        <div>
                                            <h4 className="contact-info-label">Our Location</h4>
                                            <p className="contact-info-value">No. 12 Fashion Plaza, Ikeja, Lagos, Nigeria</p>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div>
                                <h3 className="contact-social-title">Follow Us</h3>
                                <div className="contact-social-links">
                                    <a href="#" className="social-link"><Instagram size={20} /></a>
                                    <a href="#" className="social-link"><Facebook size={20} /></a>
                                    <a href="#" className="social-link"><Twitter size={20} /></a>
                                </div>
                            </div>
                        </div>

                        {/* Contact Form */}
                        <div className="contact-form-wrap">
                            <form className="contact-form">
                                <div className="form-row">
                                    <div className="form-group">
                                        <label className="form-label">Your Name</label>
                                        <input type="text" className="form-input" placeholder="John Doe" />
                                    </div>
                                    <div className="form-group">
                                        <label className="form-label">Email Address</label>
                                        <input type="email" className="form-input" placeholder="john@example.com" />
                                    </div>
                                </div>
                                <div className="form-group">
                                    <label className="form-label">Subject</label>
                                    <input type="text" className="form-input" placeholder="Order Inquiry" />
                                </div>
                                <div className="form-group">
                                    <label className="form-label">Message</label>
                                    <textarea rows="6" className="form-input form-textarea" placeholder="How can we help you?"></textarea>
                                </div>
                                <button type="submit" className="btn-primary contact-submit-btn">
                                    Send Message <Send size={20} />
                                </button>
                            </form>
                        </div>
                    </div>
                </div>
            </section>
            <style>{`
        .text-green { color: #2e7d32; }

        .contact-hero { background-color: #f9fafb; padding: 5rem 0; }
        .contact-hero-inner { text-align: center; }
        .contact-hero-title { font-size: 3rem; font-weight: 700; margin-bottom: 1.5rem; }
        .contact-hero-sub { font-size: 1.25rem; color: #4b5563; max-width: 42rem; margin: 0 auto; }

        .contact-main { padding: 5rem 0; }
        .contact-grid {
          display: grid;
          grid-template-columns: 1fr 2fr;
          gap: 3rem;
        }
        .contact-info-title { font-size: 1.5rem; font-weight: 700; margin-bottom: 2rem; }
        .contact-info-items { display: flex; flex-direction: column; gap: 1.5rem; }
        .contact-info { display: flex; flex-direction: column; gap: 2rem; }
        .contact-info-row { display: flex; align-items: flex-start; gap: 1rem; }
        .contact-info-icon {
          width: 3rem; height: 3rem;
          background-color: #dcfce7; color: #2e7d32;
          border-radius: 9999px;
          display: flex; align-items: center; justify-content: center;
          flex-shrink: 0;
        }
        .contact-info-label { font-weight: 700; }
        .contact-info-value { color: #4b5563; }

        .contact-social-title { font-weight: 700; margin-bottom: 1rem; }
        .contact-social-links { display: flex; gap: 1rem; }
        .social-link {
          width: 2.5rem; height: 2.5rem;
          background-color: #f3f4f6;
          border-radius: 9999px;
          display: flex; align-items: center; justify-content: center;
          transition: all 0.2s;
        }
        .social-link:hover { background-color: #2e7d32; color: white; }

        .contact-form-wrap {
          background: white;
          border: 1px solid #f3f4f6;
          padding: 3rem;
          border-radius: 1rem;
          box-shadow: 0 1px 3px rgba(0,0,0,0.05);
        }
        .contact-form { display: flex; flex-direction: column; gap: 1.5rem; }
        .form-row { display: grid; grid-template-columns: 1fr 1fr; gap: 1.5rem; }
        .form-group { display: flex; flex-direction: column; }
        .form-label { font-size: 0.875rem; font-weight: 600; margin-bottom: 0.5rem; }
        .form-input {
          width: 100%;
          padding: 0.75rem 1rem;
          border: 1px solid #e5e7eb;
          border-radius: 0.5rem;
          outline: none;
          font-family: inherit;
          font-size: 0.9rem;
          transition: border-color 0.2s;
        }
        .form-input:focus { border-color: #2e7d32; }
        .form-textarea { resize: none; }
        .contact-submit-btn {
          width: 100%;
          padding: 1rem;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0.5rem;
        }

        /* ===== RESPONSIVE ===== */
        @media (max-width: 768px) {
          .contact-hero { padding: 3rem 0; }
          .contact-hero-title { font-size: 2rem; }
          .contact-hero-sub { font-size: 1rem; }
          .contact-main { padding: 3rem 0; }
          .contact-grid { grid-template-columns: 1fr; gap: 2rem; }
          .contact-form-wrap { padding: 1.5rem; }
          .form-row { grid-template-columns: 1fr; gap: 1rem; }
        }
        @media (max-width: 480px) {
          .contact-hero-title { font-size: 1.75rem; }
          .contact-info-title { font-size: 1.25rem; }
        }
      `}</style>
        </div>
    );
};

export default Contact;
