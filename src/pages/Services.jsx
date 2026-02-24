import { motion } from 'framer-motion';
import { Truck, CreditCard, Box, Headphones, ShieldCheck, MapPinned } from 'lucide-react';

const Services = () => {
    const serviceItems = [
        {
            icon: <Truck size={40} className="icon-green" />,
            title: "Nationwide Waybill",
            description: "We offer reliable waybill services to all 36 states in Nigeria. Your orders reach you safely and on time."
        },
        {
            icon: <CreditCard size={40} className="icon-green" />,
            title: "Secure Payments",
            description: "Pay with your debit card via our secure payment gateway. We prioritize your financial security."
        },
        {
            icon: <Box size={40} className="icon-green" />,
            title: "Bulk Orders",
            description: "Interested in wholesale? We accommodate bulk orders for businesses and large events."
        },
        {
            icon: <Headphones size={40} className="icon-green" />,
            title: "Personal Styling",
            description: "Not sure what to pick? Our style consultants are available to help you choose the perfect outfit."
        },
        {
            icon: <ShieldCheck size={40} className="icon-green" />,
            title: "Authentic Quality",
            description: "Every product is 100% authentic and undergoes a thorough quality check before being listed."
        },
        {
            icon: <MapPinned size={40} className="icon-green" />,
            title: "Order Tracking",
            description: "Stay updated on your delivery progress with our transparent waybill tracking system."
        }
    ];

    return (
        <div className="services-page">
            <section className="services-hero">
                <div className="container services-hero-inner">
                    <h1 className="services-hero-title">Our <span className="text-green">Services</span></h1>
                    <p className="services-hero-sub">
                        Beyond selling, we provide a seamless shopping experience tailored to your needs.
                    </p>
                </div>
            </section>

            <section className="services-cards-section">
                <div className="container">
                    <div className="services-grid">
                        {serviceItems.map((item, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ delay: index * 0.1 }}
                                viewport={{ once: true }}
                                className="service-card"
                            >
                                <div className="service-card-icon">{item.icon}</div>
                                <h3 className="service-card-title">{item.title}</h3>
                                <p className="service-card-desc">{item.description}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Delivery Process */}
            <section className="waybill-section">
                <div className="container">
                    <div className="waybill-header">
                        <h2 className="waybill-title">How Waybill Works</h2>
                        <p className="waybill-subtitle">Simple steps from our store to your doorstep</p>
                    </div>
                    <div className="waybill-grid">
                        {[
                            { step: "01", title: "Place Order", desc: "Select your items and pay securely." },
                            { step: "02", title: "Processing", desc: "We pack your items with care." },
                            { step: "03", title: "Dispatch", desc: "Order handed to waybill partner." },
                            { step: "04", title: "Arrival", desc: "Receive items at your location." }
                        ].map((step, i) => (
                            <div key={i} className="waybill-step">
                                <div className="waybill-step-num">{step.step}</div>
                                <h4 className="waybill-step-title">{step.title}</h4>
                                <p className="waybill-step-desc">{step.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
            <style>{`
        .text-green { color: #2e7d32; }
        .icon-green { color: #2e7d32; }

        .services-hero { background-color: #f9fafb; padding: 5rem 0; }
        .services-hero-inner { text-align: center; }
        .services-hero-title { font-size: 3rem; font-weight: 700; margin-bottom: 1.5rem; }
        .services-hero-sub { font-size: 1.25rem; color: #4b5563; max-width: 42rem; margin: 0 auto; }

        .services-cards-section { padding: 5rem 0; }
        .services-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 2rem;
        }
        .service-card {
          padding: 2rem;
          background: white;
          border: 1px solid #f3f4f6;
          border-radius: 1rem;
          transition: box-shadow 0.3s;
        }
        .service-card:hover { box-shadow: 0 20px 25px -5px rgba(0,0,0,0.1); }
        .service-card-icon { margin-bottom: 1.5rem; }
        .service-card-title { font-size: 1.25rem; font-weight: 700; margin-bottom: 1rem; }
        .service-card-desc { color: #4b5563; line-height: 1.625; }

        .waybill-section {
          padding: 5rem 0;
          background-color: #f9fafb;
          border-top: 1px solid #f3f4f6;
          border-bottom: 1px solid #f3f4f6;
        }
        .waybill-header { text-align: center; margin-bottom: 4rem; }
        .waybill-title { font-size: 1.875rem; font-weight: 700; margin-bottom: 1rem; }
        .waybill-subtitle { color: #6b7280; }
        .waybill-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 2rem;
        }
        .waybill-step { text-align: center; position: relative; }
        .waybill-step-num { font-size: 3.75rem; font-weight: 900; color: #dcfce7; margin-bottom: 1rem; }
        .waybill-step-title { font-weight: 700; font-size: 1.125rem; margin-bottom: 0.5rem; position: relative; z-index: 1; }
        .waybill-step-desc { color: #6b7280; font-size: 0.875rem; position: relative; z-index: 1; }

        /* ===== RESPONSIVE ===== */
        @media (max-width: 768px) {
          .services-hero { padding: 3rem 0; }
          .services-hero-title { font-size: 2rem; }
          .services-hero-sub { font-size: 1rem; }
          .services-cards-section { padding: 3rem 0; }
          .services-grid { grid-template-columns: repeat(2, 1fr); gap: 1rem; }
          .service-card { padding: 1.5rem; }
          .waybill-section { padding: 3rem 0; }
          .waybill-header { margin-bottom: 2rem; }
          .waybill-grid { grid-template-columns: repeat(2, 1fr); gap: 1.5rem; }
          .waybill-title { font-size: 1.5rem; }
        }
        @media (max-width: 480px) {
          .services-hero-title { font-size: 1.75rem; }
          .services-grid { grid-template-columns: 1fr; }
          .waybill-grid { grid-template-columns: 1fr; }
          .waybill-step-num { font-size: 2.5rem; }
        }
      `}</style>
        </div>
    );
};

export default Services;
