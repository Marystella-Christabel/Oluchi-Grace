import { useState } from 'react';
import { ShieldCheck, Lock, CreditCard } from 'lucide-react';

const Checkout = () => {
    const [isSuccess, setIsSuccess] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        setIsSuccess(true);
    };

    if (isSuccess) {
        return (
            <div className="checkout-success">
                <div className="container checkout-success-inner">
                    <div className="success-icon-wrap">
                        <ShieldCheck size={48} />
                    </div>
                    <h1 className="success-title">Payment Successful!</h1>
                    <p className="success-desc">
                        Thank you for choosing Oluchi Grace Collections. Your order has been placed and our team will contact you for waybill details shortly.
                    </p>
                    <button className="btn-primary success-btn" onClick={() => window.location.href = '/'}>Back to Home</button>
                </div>
                <style>{`
          .checkout-success { padding: 5rem 0; }
          .checkout-success-inner { text-align: center; }
          .success-icon-wrap {
            width: 5rem; height: 5rem;
            background-color: #dcfce7; color: #2e7d32;
            border-radius: 9999px;
            display: flex; align-items: center; justify-content: center;
            margin: 0 auto 2rem;
          }
          .success-title { font-size: 2.5rem; font-weight: 700; margin-bottom: 1rem; color: #2e7d32; }
          .success-desc { color: #4b5563; margin-bottom: 2rem; max-width: 30rem; margin-left: auto; margin-right: auto; }
          .success-btn { padding: 0.8rem 3rem; }
          @media (max-width: 480px) {
            .checkout-success { padding: 3rem 0; }
            .success-title { font-size: 1.75rem; }
            .success-desc { font-size: 0.9rem; }
          }
        `}</style>
            </div>
        );
    }

    return (
        <div className="checkout-page">
            <div className="container">
                <div className="checkout-grid">
                    {/* Shipping Info */}
                    <div className="checkout-shipping">
                        <h1 className="checkout-heading">Secure Checkout</h1>
                        <div className="checkout-section">
                            <h3 className="checkout-section-title">
                                <span className="step-badge">1</span>
                                Shipping Address
                            </h3>
                            <div className="checkout-fields">
                                <input type="text" placeholder="Full Name" className="checkout-input" required />
                                <input type="email" placeholder="Email Address" className="checkout-input" required />
                                <input type="text" placeholder="Phone Number" className="checkout-input" required />
                                <textarea placeholder="Full Delivery Address" rows="3" className="checkout-input checkout-textarea" required></textarea>
                                <div className="checkout-row-2">
                                    <input type="text" placeholder="City" className="checkout-input" />
                                    <input type="text" placeholder="State" className="checkout-input" />
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Payment Info */}
                    <div className="checkout-payment">
                        <h3 className="checkout-section-title">
                            <span className="step-badge">2</span>
                            Debit Card Payment
                        </h3>
                        <form onSubmit={handleSubmit} className="checkout-pay-form">
                            <div className="checkout-fields">
                                <div className="input-icon-wrap">
                                    <CreditCard className="input-icon" size={20} />
                                    <input type="text" placeholder="Card Number" className="checkout-input" required />
                                </div>
                                <input type="text" placeholder="Cardholder Name" className="checkout-input" required />
                                <div className="checkout-row-2">
                                    <input type="text" placeholder="MM / YY" className="checkout-input" required />
                                    <div className="input-icon-wrap">
                                        <Lock className="input-icon" size={16} />
                                        <input type="password" placeholder="CVV" className="checkout-input" required />
                                    </div>
                                </div>
                            </div>

                            <div className="checkout-secure-note">
                                <ShieldCheck size={18} />
                                <p>Your payment information is encrypted and securely processed. We do not store your card details.</p>
                            </div>

                            <button type="submit" className="btn-primary checkout-pay-btn">
                                Pay ₦45,000 Securely
                            </button>

                            <div className="checkout-card-logos">
                                <div className="card-logo-placeholder"></div>
                                <div className="card-logo-placeholder"></div>
                                <div className="card-logo-placeholder"></div>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
            <style>{`
        .checkout-page { padding: 5rem 0; background-color: #f9fafb; }
        .checkout-grid {
          max-width: 56rem;
          margin: 0 auto;
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 3rem;
        }
        .checkout-heading { font-size: 1.875rem; font-weight: 700; margin-bottom: 2rem; }
        .checkout-section-title {
          font-weight: 700;
          display: flex;
          align-items: center;
          gap: 0.5rem;
          margin-bottom: 2rem;
        }
        .step-badge {
          width: 1.5rem; height: 1.5rem;
          background-color: #2e7d32;
          color: white;
          border-radius: 9999px;
          display: flex; align-items: center; justify-content: center;
          font-size: 0.75rem;
        }
        .checkout-shipping { display: flex; flex-direction: column; gap: 2rem; }
        .checkout-section { display: flex; flex-direction: column; gap: 1.5rem; }
        .checkout-fields { display: flex; flex-direction: column; gap: 1rem; }
        .checkout-input {
          width: 100%;
          padding: 0.75rem 1rem;
          border: 1px solid #e5e7eb;
          border-radius: 0.5rem;
          outline: none;
          font-family: inherit;
          font-size: 0.9rem;
          background: white;
          transition: border-color 0.2s;
        }
        .checkout-input:focus { border-color: #2e7d32; }
        .checkout-textarea { resize: none; }
        .checkout-row-2 { display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; }

        .checkout-payment {
          background: white;
          padding: 2rem;
          border-radius: 1rem;
          border: 1px solid #f3f4f6;
          box-shadow: 0 20px 25px -5px rgba(0,0,0,0.1);
        }
        .checkout-pay-form { display: flex; flex-direction: column; gap: 1.5rem; }
        .input-icon-wrap { position: relative; }
        .input-icon {
          position: absolute;
          right: 1rem;
          top: 50%;
          transform: translateY(-50%);
          color: #9ca3af;
        }

        .checkout-secure-note {
          background-color: #f0fdf4;
          padding: 1rem;
          border-radius: 0.5rem;
          display: flex;
          gap: 0.75rem;
          font-size: 0.875rem;
          color: #166534;
          align-items: flex-start;
        }
        .checkout-secure-note svg { flex-shrink: 0; margin-top: 2px; }

        .checkout-pay-btn { width: 100%; padding: 1rem; }
        .checkout-card-logos {
          display: flex;
          justify-content: center;
          gap: 1rem;
          opacity: 0.3;
          filter: grayscale(1);
        }
        .card-logo-placeholder { width: 2.5rem; height: 1.5rem; background: #e5e7eb; border-radius: 4px; }

        /* ===== RESPONSIVE ===== */
        @media (max-width: 768px) {
          .checkout-page { padding: 2rem 0; }
          .checkout-grid { grid-template-columns: 1fr; gap: 2rem; }
          .checkout-heading { font-size: 1.5rem; margin-bottom: 1.5rem; }
          .checkout-payment { padding: 1.5rem; }
        }
        @media (max-width: 480px) {
          .checkout-heading { font-size: 1.3rem; }
          .checkout-row-2 { grid-template-columns: 1fr; }
        }
      `}</style>
        </div>
    );
};

export default Checkout;
