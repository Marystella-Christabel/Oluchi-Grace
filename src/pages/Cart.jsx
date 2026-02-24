import { Link } from 'react-router-dom';
import { ShoppingBag, X, Plus, Minus, ArrowRight } from 'lucide-react';

const Cart = () => {
    // Mock cart items
    const cartItems = [
        { id: 1, name: "Elegant Silk Gown", price: 25000, qty: 1, image: "#2e7d32" },
        { id: 2, name: "Corporate Heels", price: 18000, qty: 1, image: "#d32f2f" },
    ];

    const subtotal = cartItems.reduce((acc, item) => acc + (item.price * item.qty), 0);
    const delivery = 2000;

    return (
        <div className="cart-page">
            <div className="container">
                <h1 className="cart-title">Your Shopping Cart</h1>

                <div className="cart-grid">
                    {/* Items */}
                    <div className="cart-items">
                        {cartItems.map((item) => (
                            <div key={item.id} className="cart-item">
                                <div style={{ backgroundColor: item.image }} className="cart-item-image"></div>
                                <div className="cart-item-info">
                                    <h3 className="cart-item-name">{item.name}</h3>
                                    <p className="cart-item-price">₦{item.price.toLocaleString()}</p>
                                </div>
                                <div className="cart-item-qty">
                                    <button className="qty-btn"><Minus size={16} /></button>
                                    <span className="qty-value">{item.qty}</span>
                                    <button className="qty-btn"><Plus size={16} /></button>
                                </div>
                                <button className="cart-item-remove"><X size={20} /></button>
                            </div>
                        ))}

                        {cartItems.length === 0 && (
                            <div className="cart-empty">
                                <ShoppingBag size={64} className="cart-empty-icon" />
                                <p className="cart-empty-text">Your cart is empty.</p>
                                <Link to="/shop" className="btn-primary">Start Shopping</Link>
                            </div>
                        )}
                    </div>

                    {/* Summary */}
                    <div className="cart-summary-wrap">
                        <div className="cart-summary">
                            <h2 className="cart-summary-title">Order Summary</h2>
                            <div className="cart-summary-rows">
                                <div className="cart-summary-row">
                                    <span>Subtotal</span>
                                    <span>₦{subtotal.toLocaleString()}</span>
                                </div>
                                <div className="cart-summary-row">
                                    <span>Waybill (Delivery)</span>
                                    <span>₦{delivery.toLocaleString()}</span>
                                </div>
                                <div className="cart-summary-total">
                                    <span>Total</span>
                                    <span>₦{(subtotal + delivery).toLocaleString()}</span>
                                </div>
                            </div>
                            <Link to="/checkout" className="btn-primary cart-checkout-btn">
                                Checkout <ArrowRight size={20} />
                            </Link>
                            <p className="cart-delivery-note">
                                Estimated delivery time: 2-4 business days.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
            <style>{`
        .cart-page { padding: 5rem 0; }
        .cart-title { font-size: 2.5rem; font-weight: 700; margin-bottom: 3rem; }

        .cart-grid {
          display: grid;
          grid-template-columns: 2fr 1fr;
          gap: 3rem;
        }
        .cart-items { display: flex; flex-direction: column; gap: 1.5rem; }
        .cart-item {
          display: flex;
          gap: 1.5rem;
          padding: 1.5rem;
          background: white;
          border: 1px solid #f3f4f6;
          border-radius: 0.75rem;
          align-items: center;
        }
        .cart-item-image {
          width: 6rem; height: 6rem;
          border-radius: 0.5rem;
          flex-shrink: 0;
          opacity: 0.4;
        }
        .cart-item-info { flex-grow: 1; }
        .cart-item-name { font-weight: 700; font-size: 1.125rem; }
        .cart-item-price { color: #2e7d32; font-weight: 700; }
        .cart-item-qty {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          background-color: #f3f4f6;
          border-radius: 0.5rem;
          padding: 0.25rem;
        }
        .qty-btn {
          width: 2rem; height: 2rem;
          display: flex; align-items: center; justify-content: center;
          border-radius: 4px;
          transition: background-color 0.2s;
        }
        .qty-btn:hover { background: white; }
        .qty-value { font-weight: 700; width: 1rem; text-align: center; }
        .cart-item-remove {
          color: #9ca3af;
          padding: 0.5rem;
          transition: color 0.2s;
        }
        .cart-item-remove:hover { color: #dc2626; }

        .cart-empty { text-align: center; padding: 3rem 0; }
        .cart-empty-icon { margin: 0 auto 1.5rem; color: #e5e7eb; }
        .cart-empty-text { color: #6b7280; margin-bottom: 2rem; }

        .cart-summary {
          background-color: #f9fafb;
          padding: 2rem;
          border-radius: 1rem;
          border: 1px solid #f3f4f6;
          position: sticky;
          top: 6rem;
        }
        .cart-summary-title { font-size: 1.25rem; font-weight: 700; margin-bottom: 1.5rem; }
        .cart-summary-rows { display: flex; flex-direction: column; gap: 1rem; margin-bottom: 2rem; }
        .cart-summary-row { display: flex; justify-content: space-between; color: #4b5563; }
        .cart-summary-total {
          display: flex;
          justify-content: space-between;
          font-weight: 700;
          font-size: 1.125rem;
          color: #2e7d32;
          padding-top: 1rem;
          border-top: 1px solid #e5e7eb;
        }
        .cart-checkout-btn {
          width: 100%;
          padding: 1rem;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0.5rem;
        }
        .cart-delivery-note {
          text-align: center;
          font-size: 0.75rem;
          color: #6b7280;
          margin-top: 1.5rem;
        }

        /* ===== RESPONSIVE ===== */
        @media (max-width: 768px) {
          .cart-page { padding: 2rem 0; }
          .cart-title { font-size: 1.75rem; margin-bottom: 1.5rem; }
          .cart-grid { grid-template-columns: 1fr; gap: 2rem; }
          .cart-item { flex-wrap: wrap; gap: 1rem; padding: 1rem; }
          .cart-item-image { width: 4rem; height: 4rem; }
          .cart-item-info { min-width: 0; }
          .cart-summary { position: static; }
        }
        @media (max-width: 480px) {
          .cart-title { font-size: 1.5rem; }
          .cart-item { flex-direction: column; align-items: flex-start; }
          .cart-item-image { width: 100%; height: 8rem; border-radius: 0.5rem; }
          .cart-item-qty { align-self: flex-start; }
          .cart-item-remove { align-self: flex-end; margin-top: -2rem; }
        }
      `}</style>
        </div>
    );
};

export default Cart;
