import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";

const ProductCard = ({ product, addToCart, addToFavorites }) => {
  const [color, setColor] = useState(product.colors && product.colors.length > 0 ? product.colors[0] : "");
  const [showAuthModal, setShowAuthModal] = useState(false);
  const navigate = useNavigate();
  const user = useSelector((state) => state.user.user);

  if (!product || !product.name) {
    return <div>Product not available</div>;
  }

  const handleAddToCart = (e) => {
    e.preventDefault(); 
    if (!user) {
      setShowAuthModal(true);
      return;
    }
    addToCart(product, color);
  };

  const handleAddToFavorites = (e) => {
    e.preventDefault(); 
    if (!user) {
      setShowAuthModal(true);
      return;
    }
    addToFavorites(product);
  };

  const handleLogin = () => {
    setShowAuthModal(false);
    navigate("/login");
  };

  const handleRegister = () => {
    setShowAuthModal(false);
    navigate("/register");
  };

  return (
    <>
      {/* Modal d'authentification */}
      {showAuthModal && (
        <div className="auth-modal-overlay" onClick={() => setShowAuthModal(false)}>
          <div className="auth-modal" onClick={(e) => e.stopPropagation()}>
            <div className="auth-modal-header">
              <h3>🔒 Authentication Required</h3>
              <button 
                className="auth-modal-close"
                onClick={() => setShowAuthModal(false)}
              >
                ×
              </button>
            </div>
            <div className="auth-modal-body">
              <p>Please login or register to continue shopping</p>
              <div className="auth-modal-buttons">
                <button 
                  className="btn-login"
                  onClick={handleLogin}
                >
                  Login
                </button>
                <button 
                  className="btn-register"
                  onClick={handleRegister}
                >
                  Register
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      <Link to={`/details/${product?._id}`}>
        <div className="product-card">
          {product?.images && product?.images.length > 0 && (
            <img 
              src={product?.images[0]} 
              alt={product?.name} 
              className="product-image"
            />
          )}
          
          <div className="product-body">
            <div className="product-header">
              <h3 className="product-name">{product?.name}</h3>
              {product?.brand && (
                <span className="product-brand">
                  {product?.brand}
                </span>
              )}
            </div>
            
            <p className="product-description">
              {product?.description || 'No description available'}
            </p>
            
            <div className="product-price-rating">
              <h4 className="product-price">
                {product?.price ? `${product?.price} TND` : 'Price not available'}
              </h4>
              
              {product?.rating && (
                <div className="product-rating">
                  <span>⭐</span>
                  <span>{product?.rating}</span>
                </div>
              )}
            </div>

            {product.stock !== undefined && (
              <p className={`product-stock ${product.stock > 0 ? "in-stock" : "out-stock"}`}>
                Stock: {product?.stock > 0 ? `${product?.stock} available` : 'Out of stock'}
              </p>
            )}

            {product.colors && product.colors.length > 0 && (
              <div className="product-color">
                <label>Color:</label>
                <select 
                  value={color} 
                  onChange={(e) => setColor(e.target.value)}
                >
                  {product.colors.map((c, idx) => (
                    <option key={idx} value={c}>{c}</option>
                  ))}
                </select>
              </div>
            )}

            <div className="card-actions">
              <button 
                onClick={handleAddToCart}
                className="btn-cart"
                title={!user ? "Please login or register" : "Add to cart"}
              >
                Add to Cart
              </button>
              <button 
                onClick={handleAddToFavorites}
                className="btn-favorite"
                title={!user ? "Please login or register" : "Add to favorites"}
              >
                ❤️
              </button>
            </div>
          </div>
        </div>
      </Link>
    </>
  );
};

export default ProductCard;
