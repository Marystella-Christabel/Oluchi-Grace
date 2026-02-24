import { useState } from 'react';
import { motion } from 'framer-motion';
import { ShoppingCart, Search, Tag } from 'lucide-react';

const products = [
    { id: 1, name: "Elegant Silk Gown", price: 25000, category: "clothing", image: "#2e7d32", description: "Soft silk material for high-end occasions." },
    { id: 2, name: "Corporate Heels", price: 18000, category: "footwear", image: "#d32f2f", description: "Comfortable and stylish for office wear." },
    { id: 3, name: "Casual Denim Set", price: 15000, category: "clothing", image: "#757575", description: "Relaxed fit for everyday elegance." },
    { id: 4, name: "Floral Summer Dress", price: 12000, category: "clothing", image: "#16a34a", description: "Breezy and beautiful for the summer heat." },
    { id: 5, name: "Leather Loafers", price: 22000, category: "footwear", image: "#333333", description: "Genuine leather for premium durability." },
    { id: 6, name: "Vintage Sneakers", price: 20000, category: "footwear", image: "#dc2626", description: "Classic design with modern comfort." },
];

const Shop = () => {
    const [filter, setFilter] = useState('all');
    const [searchTerm, setSearchTerm] = useState('');

    const filteredProducts = products.filter(p =>
        (filter === 'all' || p.category === filter) &&
        p.name.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="shop-page">
            <div className="container">
                <header className="shop-header">
                    <div>
                        <h1 className="shop-title">Our Collections</h1>
                        <p className="shop-subtitle">Discover quality attire and footwear for every occasion.</p>
                    </div>

                    <div className="shop-controls">
                        <div className="search-box">
                            <Search className="search-icon" size={18} />
                            <input
                                type="text"
                                placeholder="Search items..."
                                className="search-input"
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                            />
                        </div>
                        <div className="filter-group">
                            <button
                                onClick={() => setFilter('all')}
                                className={`filter-btn ${filter === 'all' ? 'filter-btn--active' : ''}`}
                            >
                                All
                            </button>
                            <button
                                onClick={() => setFilter('clothing')}
                                className={`filter-btn ${filter === 'clothing' ? 'filter-btn--active' : ''}`}
                            >
                                Clothing
                            </button>
                            <button
                                onClick={() => setFilter('footwear')}
                                className={`filter-btn ${filter === 'footwear' ? 'filter-btn--active' : ''}`}
                            >
                                Footwear
                            </button>
                        </div>
                    </div>
                </header>

                <div className="products-grid">
                    {filteredProducts.map((product) => (
                        <motion.div
                            layout
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            key={product.id}
                            className="product-card"
                        >
                            <div className="product-image">
                                <div style={{ backgroundColor: product.image }} className="product-swatch"></div>
                                <div className="product-badge">
                                    <Tag size={10} /> New
                                </div>
                                <button className="product-cart-btn">
                                    <ShoppingCart size={20} />
                                </button>
                            </div>
                            <div className="product-info">
                                <div className="product-top">
                                    <h3 className="product-name">{product.name}</h3>
                                    <span className="product-price">₦{product.price.toLocaleString()}</span>
                                </div>
                                <p className="product-desc">{product.description}</p>
                                <button className="btn-primary product-buy-btn">Buy Now</button>
                            </div>
                        </motion.div>
                    ))}
                </div>

                {filteredProducts.length === 0 && (
                    <div className="shop-empty">
                        <h3>No products found matching your search.</h3>
                    </div>
                )}
            </div>
            <style>{`
        .shop-page { padding: 3rem 0; }
        .shop-header {
          margin-bottom: 3rem;
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 1.5rem;
          flex-wrap: wrap;
        }
        .shop-title { font-size: 2.5rem; font-weight: 700; margin-bottom: 0.5rem; }
        .shop-subtitle { color: #6b7280; }
        .shop-controls { display: flex; gap: 1rem; align-items: center; flex-wrap: wrap; }
        .search-box { position: relative; }
        .search-icon {
          position: absolute;
          left: 0.75rem;
          top: 50%;
          transform: translateY(-50%);
          color: #9ca3af;
        }
        .search-input {
          padding: 0.5rem 1rem 0.5rem 2.5rem;
          border: 1px solid #e5e7eb;
          border-radius: 0.5rem;
          outline: none;
          font-family: inherit;
          font-size: 0.9rem;
          width: 200px;
          transition: border-color 0.2s;
        }
        .search-input:focus { border-color: #2e7d32; }
        .filter-group {
          display: flex;
          gap: 0.25rem;
          background-color: #f3f4f6;
          padding: 0.25rem;
          border-radius: 0.5rem;
        }
        .filter-btn {
          padding: 0.375rem 1rem;
          border-radius: 0.375rem;
          font-size: 0.875rem;
          font-weight: 500;
          color: #6b7280;
          transition: all 0.2s;
        }
        .filter-btn--active {
          background: white;
          box-shadow: 0 1px 3px rgba(0,0,0,0.1);
          color: #2e7d32;
        }

        .products-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 2rem;
        }
        .product-card {
          background: white;
          border-radius: 0.75rem;
          border: 1px solid #f3f4f6;
          overflow: hidden;
          transition: box-shadow 0.3s;
        }
        .product-card:hover { box-shadow: 0 20px 25px -5px rgba(0,0,0,0.1); }
        .product-image {
          height: 16rem;
          position: relative;
          background-color: #f3f4f6;
          overflow: hidden;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .product-swatch { width: 5rem; height: 5rem; border-radius: 0.5rem; opacity: 0.4; }
        .product-badge {
          position: absolute;
          top: 1rem;
          left: 1rem;
          background-color: #dc2626;
          color: white;
          font-size: 10px;
          font-weight: 700;
          padding: 0.2rem 0.5rem;
          border-radius: 4px;
          text-transform: uppercase;
          display: flex;
          align-items: center;
          gap: 0.25rem;
        }
        .product-cart-btn {
          position: absolute;
          bottom: 1rem;
          right: 1rem;
          background: white;
          color: #111;
          padding: 0.75rem;
          border-radius: 9999px;
          box-shadow: 0 10px 15px -3px rgba(0,0,0,0.1);
          transform: translateY(2.5rem);
          opacity: 0;
          transition: all 0.3s;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .product-card:hover .product-cart-btn { transform: translateY(0); opacity: 1; }
        .product-info { padding: 1.5rem; }
        .product-top { display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 0.5rem; gap: 0.5rem; }
        .product-name { font-weight: 700; font-size: 1.125rem; transition: color 0.2s; }
        .product-card:hover .product-name { color: #2e7d32; }
        .product-price { font-weight: 700; color: #2e7d32; white-space: nowrap; }
        .product-desc {
          color: #6b7280;
          font-size: 0.875rem;
          margin-bottom: 1rem;
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
        .product-buy-btn { width: 100%; padding: 0.5rem; font-size: 0.875rem; }

        .shop-empty { padding: 5rem 0; text-align: center; }
        .shop-empty h3 { font-size: 1.25rem; font-weight: 700; color: #9ca3af; }

        /* ===== RESPONSIVE ===== */
        @media (max-width: 1024px) {
          .products-grid { grid-template-columns: repeat(2, 1fr); }
        }
        @media (max-width: 768px) {
          .shop-page { padding: 2rem 0; }
          .shop-header { flex-direction: column; align-items: flex-start; }
          .shop-title { font-size: 2rem; }
          .shop-controls { width: 100%; }
          .search-input { width: 100%; }
          .search-box { width: 100%; }
          .filter-group { width: 100%; justify-content: center; }
          .products-grid { grid-template-columns: repeat(2, 1fr); gap: 1rem; }
          .product-info { padding: 1rem; }
          .product-image { height: 12rem; }
        }
        @media (max-width: 480px) {
          .shop-title { font-size: 1.6rem; }
          .products-grid { grid-template-columns: 1fr; gap: 1rem; }
          .product-image { height: 14rem; }
          .product-cart-btn { transform: translateY(0); opacity: 1; }
          .filter-btn { padding: 0.375rem 0.75rem; font-size: 0.8rem; }
        }
      `}</style>
        </div>
    );
};

export default Shop;
