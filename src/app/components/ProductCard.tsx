'use client';

import Image from 'next/image';
import { useState } from 'react';
import '../styles/product-card.css';

type ProductCardProps = {
  product: {
    id: number;
    title: string;
    price: string;
    category: string;
    description: string;
    image: string;
  };
};

export default function ProductCard({ product }: ProductCardProps) {
  const [showLoginPrompt, setShowLoginPrompt] = useState(false);

  // Clean up title for display
  const displayTitle = product.title.length > 30 
    ? product.title.substring(0, 30) + '...' 
    : product.title;

  // Clean up description
  const displayDescription = product.description.length > 80
    ? product.description.substring(0, 80) + '...'
    : product.description;

  return (
    <div className="product-card">
      {/* Product Image from API */}
      <div className="product-image">
        <Image
          src={product.image}
          alt={`${product.title} - Handcrafted ${product.category} from Mett & Muse`}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="product-img"
          onError={(e) => {
            // Handle image loading errors
            const target = e.target as HTMLImageElement;
            target.src = `https://via.placeholder.com/300x300?text=${encodeURIComponent(product.title)}`;
          }}
        />
      </div>

      {/* Product Info */}
      <div className="product-info">
        <h3 className="product-title">{displayTitle}</h3>
        <p className="product-description">{displayDescription}</p>
        
        <div className="product-actions">
          <span className="product-price">${product.price}</span>
          <button 
            className="add-to-cart-btn"
            onClick={() => setShowLoginPrompt(true)}
          >
            Add to Cart
          </button>
        </div>
      </div>

      {/* Login Prompt Modal */}
      {showLoginPrompt && (
        <div className="login-modal-overlay">
          <div className="login-modal">
            <h3>Sign in or Create an account</h3>
            <p>Please sign in or create an account to see pricing and add items to cart.</p>
            <div className="modal-actions">
              <button 
                className="cancel-btn"
                onClick={() => setShowLoginPrompt(false)}
              >
                Cancel
              </button>
              <button className="signin-btn">
                Sign In
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}