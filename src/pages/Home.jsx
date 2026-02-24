import { motion } from 'framer-motion';
import { ShoppingBag, ArrowRight, ShieldCheck, Truck, Clock } from 'lucide-react';
import { Link } from 'react-router-dom';

const Home = () => {
    return (
        <div className="home">
            {/* Hero Section */}
            <section className="hero-section">
                <div className="container hero-grid">
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                        className="hero-content"
                    >
                        <div className="hero-badge">
                            Mega Sales Now Live!
                        </div>
                        <h1 className="hero-heading">
                            Elevate Your <span className="text-green">Style</span> with Oluchi Grace
                        </h1>
                        <p className="hero-subtext">
                            Discover our exclusive collection of premium clothing and footwears. Quality meets comfort in every piece.
                        </p>
                        <div className="hero-buttons">
                            <Link to="/shop" className="btn-primary hero-btn">
                                Shop Now <ShoppingBag size={20} />
                            </Link>
                            <Link to="/about" className="btn-outline hero-btn">
                                Learn More <ArrowRight size={20} />
                            </Link>
                        </div>
                    </motion.div>
                    <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.8 }}
                        className="hero-visual"
                    >
                        <div className="hero-blur-circle"></div>
                        <div className="hero-image-box">
                            <div className="hero-image-text">
                                <span className="hero-image-title">Collections</span>
                                <span className="hero-image-subtitle">Clothing & Footwears</span>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Sales Advertisement Section */}
            <section className="sales-section">
                <div className="container">
                    <motion.div
                        animate={{ x: [0, -100, 0] }}
                        transition={{ repeat: Infinity, duration: 10, ease: "linear" }}
                        className="sales-marquee"
                    >
                        <span>Exclusive Deals • Limited Stock • Massive Sales • Best Quality</span>
                        <span>Exclusive Deals • Limited Stock • Massive Sales • Best Quality</span>
                    </motion.div>
                    <div className="sales-content">
                        <h2 className="sales-heading">Limited Time Flash Sale!</h2>
                        <p className="sales-subtext">Get up to 40% off on all footwear collections this weekend.</p>
                        <Link to="/shop" className="sales-cta">
                            Grab the Deal
                        </Link>
                    </div>
                </div>
            </section>

            {/* Featured Categories */}
            <section className="categories-section">
                <div className="container">
                    <div className="section-header">
                        <h2 className="section-title">Featured Collections</h2>
                        <p className="section-subtitle">Pick the best pieces chosen for you this season</p>
                    </div>
                    <div className="categories-grid">
                        <Link to="/shop?category=clothing" className="category-card">
                            <div className="category-overlay"></div>
                            <div className="category-info">
                                <h3 className="category-title">Premium Clothing</h3>
                                <p className="category-desc">Elegance in every stitch</p>
                                <span className="category-cta">Explore</span>
                            </div>
                        </Link>
                        <Link to="/shop?category=footwear" className="category-card category-card--alt">
                            <div className="category-overlay"></div>
                            <div className="category-info">
                                <h3 className="category-title">Collection Footwears</h3>
                                <p className="category-desc">Walk with confidence</p>
                                <span className="category-cta">Explore</span>
                            </div>
                        </Link>
                    </div>
                </div>
            </section>

            {/* Services Highlight */}
            <section className="highlights-section">
                <div className="container highlights-grid">
                    <div className="highlight-item">
                        <div className="highlight-icon">
                            <Truck size={32} />
                        </div>
                        <h4 className="highlight-title">Fast Waybill</h4>
                        <p className="highlight-desc">Secure and speedy delivery of your orders across the country.</p>
                    </div>
                    <div className="highlight-item">
                        <div className="highlight-icon">
                            <ShieldCheck size={32} />
                        </div>
                        <h4 className="highlight-title">Secure Payment</h4>
                        <p className="highlight-desc">Pay safely with your debit card using our encrypted system.</p>
                    </div>
                    <div className="highlight-item">
                        <div className="highlight-icon">
                            <Clock size={32} />
                        </div>
                        <h4 className="highlight-title">24/7 Support</h4>
                        <p className="highlight-desc">We are always available to assist with your shopping needs.</p>
                    </div>
                </div>
            </section>

            <style>{`
        .hero-section {
          background-color: #f9fafb;
          min-height: 80vh;
          display: flex;
          align-items: center;
          overflow: hidden;
          position: relative;
          padding: 3rem 0;
        }
        .hero-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 3rem;
          align-items: center;
        }
        .hero-badge {
          display: inline-block;
          padding: 0.25rem 1rem;
          background-color: #fee2e2;
          color: #dc2626;
          border-radius: 9999px;
          font-size: 0.875rem;
          font-weight: 700;
          margin-bottom: 1rem;
          text-transform: uppercase;
          letter-spacing: 0.05em;
        }
        .hero-heading {
          font-size: 4.5rem;
          font-weight: 700;
          line-height: 1.1;
          margin-bottom: 1.5rem;
        }
        .text-green { color: #2e7d32; }
        .hero-subtext {
          font-size: 1.125rem;
          color: #4b5563;
          margin-bottom: 2rem;
          max-width: 32rem;
        }
        .hero-buttons { display: flex; gap: 1rem; flex-wrap: wrap; }
        .hero-btn { display: inline-flex; align-items: center; gap: 0.5rem; }
        .btn-outline {
          padding: 0.75rem 1.5rem;
          border: 1px solid #d1d5db;
          border-radius: 4px;
          font-weight: 600;
          transition: background-color 0.2s;
        }
        .btn-outline:hover { background-color: #f3f4f6; }
        .hero-visual { position: relative; }
        .hero-blur-circle {
          position: absolute;
          top: -2.5rem;
          right: -2.5rem;
          width: 16rem;
          height: 16rem;
          background-color: #dcfce7;
          border-radius: 9999px;
          filter: blur(64px);
          opacity: 0.5;
        }
        .hero-image-box {
          background: linear-gradient(to bottom right, #16a34a, #166534);
          border-radius: 1rem;
          width: 100%;
          height: 500px;
          overflow: hidden;
          box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.25);
          position: relative;
          z-index: 10;
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
        }
        .hero-image-text { text-align: center; padding: 2rem; }
        .hero-image-title { display: block; font-size: 2.5rem; font-weight: 700; margin-bottom: 0.5rem; }
        .hero-image-subtitle { display: block; font-size: 1.25rem; opacity: 0.8; font-style: italic; }

        /* Sales */
        .sales-section {
          padding: 4rem 0;
          background-color: #dc2626;
          color: white;
          overflow: hidden;
          position: relative;
        }
        .sales-marquee {
          display: flex;
          gap: 5rem;
          white-space: nowrap;
          font-size: 1.875rem;
          font-weight: 900;
          text-transform: uppercase;
          font-style: italic;
          opacity: 0.2;
          position: absolute;
          top: 0;
        }
        .sales-content { position: relative; z-index: 10; text-align: center; }
        .sales-heading { font-size: 2.5rem; font-weight: 700; margin-bottom: 1rem; }
        .sales-subtext { font-size: 1.25rem; opacity: 0.9; margin-bottom: 2rem; }
        .sales-cta {
          display: inline-block;
          background: white;
          color: #dc2626;
          padding: 0.75rem 2rem;
          border-radius: 9999px;
          font-weight: 700;
          transition: background-color 0.2s;
          box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1);
        }
        .sales-cta:hover { background-color: #fef2f2; }

        /* Categories */
        .categories-section { padding: 5rem 0; }
        .section-header { text-align: center; margin-bottom: 4rem; }
        .section-title { font-size: 1.875rem; font-weight: 700; margin-bottom: 1rem; }
        .section-subtitle { color: #6b7280; }
        .categories-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 2rem;
        }
        .category-card {
          position: relative;
          height: 400px;
          overflow: hidden;
          border-radius: 0.75rem;
          background-color: #e5e7eb;
          display: block;
        }
        .category-card--alt { background-color: #d1d5db; }
        .category-overlay {
          position: absolute;
          inset: 0;
          background-color: rgba(0, 0, 0, 0.3);
          transition: background-color 0.3s;
          z-index: 1;
        }
        .category-card:hover .category-overlay { background-color: rgba(0, 0, 0, 0.2); }
        .category-info { position: absolute; bottom: 2.5rem; left: 2.5rem; z-index: 2; }
        .category-title { font-size: 1.875rem; font-weight: 700; color: white; margin-bottom: 0.5rem; }
        .category-desc { color: white; opacity: 0.8; margin-bottom: 1rem; }
        .category-cta {
          display: inline-block;
          background: white;
          color: black;
          padding: 0.5rem 1.5rem;
          border-radius: 4px;
          font-size: 0.875rem;
          font-weight: 700;
          transition: all 0.3s;
        }
        .category-card:hover .category-cta { background-color: #16a34a; color: white; }

        /* Highlights */
        .highlights-section { padding: 5rem 0; background-color: #f9fafb; }
        .highlights-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 3rem;
          text-align: center;
        }
        .highlight-item { display: flex; flex-direction: column; align-items: center; }
        .highlight-icon {
          width: 4rem;
          height: 4rem;
          background-color: #dcfce7;
          color: #2e7d32;
          border-radius: 9999px;
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 1.5rem;
        }
        .highlight-title { font-size: 1.25rem; font-weight: 700; margin-bottom: 0.75rem; }
        .highlight-desc { color: #4b5563; }

        /* ===== RESPONSIVE ===== */
        @media (max-width: 768px) {
          .hero-section { min-height: auto; padding: 2rem 0; }
          .hero-grid { grid-template-columns: 1fr; gap: 2rem; }
          .hero-heading { font-size: 2.5rem; }
          .hero-subtext { font-size: 1rem; }
          .hero-visual { display: none; }
          .sales-heading { font-size: 1.75rem; }
          .sales-subtext { font-size: 1rem; }
          .sales-section { padding: 3rem 0; }
          .categories-grid { grid-template-columns: 1fr; }
          .category-card { height: 280px; }
          .category-info { bottom: 1.5rem; left: 1.5rem; }
          .category-title { font-size: 1.5rem; }
          .highlights-grid { grid-template-columns: 1fr; gap: 2rem; }
          .categories-section { padding: 3rem 0; }
          .highlights-section { padding: 3rem 0; }
          .section-header { margin-bottom: 2rem; }
        }

        @media (max-width: 480px) {
          .hero-heading { font-size: 2rem; }
          .hero-badge { font-size: 0.75rem; padding: 0.2rem 0.75rem; }
          .hero-buttons { flex-direction: column; }
          .hero-btn { justify-content: center; width: 100%; text-align: center; }
          .sales-heading { font-size: 1.4rem; }
          .sales-subtext { font-size: 0.9rem; margin-bottom: 1.5rem; }
          .category-card { height: 220px; }
          .category-title { font-size: 1.25rem; }
          .category-desc { font-size: 0.875rem; }
          .section-title { font-size: 1.5rem; }
        }
      `}</style>
        </div>
    );
};

export default Home;
