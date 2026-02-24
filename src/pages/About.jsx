import { motion } from 'framer-motion';
import { Award, Users, Heart, Camera } from 'lucide-react';

const About = () => {
    return (
        <div className="about">
            {/* Hero */}
            <section className="about-hero">
                <div className="container about-hero-inner">
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="about-hero-title"
                    >
                        The Story of <span className="text-green">Oluchi Grace</span>
                    </motion.h1>
                    <p className="about-hero-sub">
                        Redefining elegance and comfort through curated clothing and footwear collections since 2020.
                    </p>
                </div>
            </section>

            {/* Content */}
            <section className="about-content-section">
                <div className="container about-content-grid">
                    <div className="about-image-wrap">
                        <div className="about-image-placeholder">
                            <Camera size={64} />
                        </div>
                        <div className="about-years-badge">
                            <p className="about-years-num">5+ Years</p>
                            <p className="about-years-label">of Excellence</p>
                        </div>
                    </div>
                    <div>
                        <h2 className="about-journey-title">Our Journey</h2>
                        <p className="about-journey-text">
                            Founded by Oluchi Grace, our brand was born out of a passion for high-quality fashion that doesn't compromise on comfort. What started as a small local boutique has grown into a premium destination for fashion enthusiasts seeking unique clothing and footwear.
                        </p>
                        <p className="about-journey-text" style={{ marginBottom: '2rem' }}>
                            We believe that what you wear is an extension of your personality. That's why every piece in our collection is handpicked to ensure it meets our rigorous standards of quality, style, and durability.
                        </p>
                        <div className="about-features-grid">
                            <div className="about-feature">
                                <div className="about-feature-icon">
                                    <Award size={20} />
                                </div>
                                <div>
                                    <h4 className="about-feature-title">Quality First</h4>
                                    <p className="about-feature-desc">Premium materials only.</p>
                                </div>
                            </div>
                            <div className="about-feature">
                                <div className="about-feature-icon">
                                    <Heart size={20} />
                                </div>
                                <div>
                                    <h4 className="about-feature-title">Customer Love</h4>
                                    <p className="about-feature-desc">100% satisfaction goal.</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Values */}
            <section className="about-values-section">
                <div className="container about-values-inner">
                    <h2 className="about-values-title">Our Core Values</h2>
                    <div className="about-values-grid">
                        <div className="about-value-item">
                            <Users className="about-value-icon" size={48} />
                            <h3 className="about-value-name">Inclusivity</h3>
                            <p className="about-value-desc">Fashion for every body type and every personality.</p>
                        </div>
                        <div className="about-value-item">
                            <Award className="about-value-icon" size={48} />
                            <h3 className="about-value-name">Excellence</h3>
                            <p className="about-value-desc">Setting the standard in the Nigerian fashion industry.</p>
                        </div>
                        <div className="about-value-item">
                            <Truck className="about-value-icon" size={48} />
                            <h3 className="about-value-name">Reliability</h3>
                            <p className="about-value-desc">Prompt waybill and secure transactions every time.</p>
                        </div>
                    </div>
                </div>
            </section>
            <style>{`
        .text-green { color: #2e7d32; }

        .about-hero { background-color: #f9fafb; padding: 5rem 0; border-bottom: 1px solid #f3f4f6; }
        .about-hero-inner { text-align: center; }
        .about-hero-title { font-size: 3rem; font-weight: 700; margin-bottom: 1.5rem; }
        .about-hero-sub { font-size: 1.25rem; color: #4b5563; max-width: 42rem; margin: 0 auto; }

        .about-content-section { padding: 5rem 0; }
        .about-content-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 4rem;
          align-items: center;
        }
        .about-image-wrap { position: relative; }
        .about-image-placeholder {
          aspect-ratio: 4 / 5;
          background-color: #e5e7eb;
          border-radius: 1rem;
          overflow: hidden;
          box-shadow: 0 25px 50px -12px rgba(0,0,0,0.25);
          display: flex;
          align-items: center;
          justify-content: center;
          color: #9ca3af;
        }
        .about-years-badge {
          position: absolute;
          bottom: -1.5rem;
          right: -1.5rem;
          background: white;
          padding: 1.5rem;
          border-radius: 0.75rem;
          box-shadow: 0 20px 25px -5px rgba(0,0,0,0.1);
          border: 1px solid #f3f4f6;
        }
        .about-years-num { color: #2e7d32; font-weight: 700; font-size: 1.5rem; }
        .about-years-label { color: #6b7280; font-size: 0.875rem; }

        .about-journey-title { font-size: 1.875rem; font-weight: 700; margin-bottom: 1.5rem; }
        .about-journey-text { color: #4b5563; margin-bottom: 1.5rem; font-size: 1.125rem; line-height: 1.625; }
        .about-features-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 1.5rem;
        }
        .about-feature { display: flex; align-items: flex-start; gap: 1rem; }
        .about-feature-icon {
          width: 2.5rem; height: 2.5rem;
          background-color: #dcfce7; color: #2e7d32;
          border-radius: 0.5rem;
          display: flex; align-items: center; justify-content: center;
          flex-shrink: 0;
        }
        .about-feature-title { font-weight: 700; }
        .about-feature-desc { font-size: 0.875rem; color: #6b7280; }

        .about-values-section { padding: 5rem 0; background-color: #064e3b; color: white; }
        .about-values-inner { text-align: center; }
        .about-values-title { font-size: 1.875rem; font-weight: 700; margin-bottom: 4rem; color: white; }
        .about-values-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 3rem;
        }
        .about-value-item { text-align: center; }
        .about-value-icon { margin: 0 auto 1.5rem; opacity: 0.8; }
        .about-value-name { font-size: 1.25rem; font-weight: 700; margin-bottom: 1rem; }
        .about-value-desc { opacity: 0.7; }

        /* ===== RESPONSIVE ===== */
        @media (max-width: 768px) {
          .about-hero { padding: 3rem 0; }
          .about-hero-title { font-size: 2rem; }
          .about-hero-sub { font-size: 1rem; }
          .about-content-section { padding: 3rem 0; }
          .about-content-grid { grid-template-columns: 1fr; gap: 2rem; }
          .about-years-badge { display: none; }
          .about-image-placeholder { aspect-ratio: 16 / 9; }
          .about-journey-title { font-size: 1.5rem; }
          .about-journey-text { font-size: 1rem; }
          .about-values-section { padding: 3rem 0; }
          .about-values-title { margin-bottom: 2rem; font-size: 1.5rem; }
          .about-values-grid { grid-template-columns: 1fr; gap: 2rem; }
        }
        @media (max-width: 480px) {
          .about-hero-title { font-size: 1.75rem; }
          .about-features-grid { grid-template-columns: 1fr; }
        }
      `}</style>
        </div>
    );
};

const Truck = ({ size, className }) => <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="1" y="3" width="15" height="13"></rect><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"></polygon><circle cx="5.5" cy="18.5" r="2.5"></circle><circle cx="18.5" cy="18.5" r="2.5"></circle></svg>;

export default About;
