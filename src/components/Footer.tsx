import React from 'react';
import { ShoppingCart } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useNavigate } from 'react-router-dom';

const Footer: React.FC = () => {
  const { getTotalItems, getTotalPrice } = useCart();
  const navigate = useNavigate();
  const totalItems = getTotalItems();
  const totalPrice = getTotalPrice();

  return (
    <footer className="fixed bottom-0 left-0 right-0 bg-gray-900 text-white shadow-lg z-20">
      <div className="max-w-7xl mx-auto px-4 py-4">
        <div className="flex items-center justify-between flex-wrap gap-4">
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2">
              <ShoppingCart className="w-5 h-5" />
              <span className="font-semibold">Cart Items:</span>
              <span className="bg-blue-600 px-3 py-1 rounded-full font-bold">
                {totalItems}
              </span>
            </div>
          </div>
          
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <span className="text-gray-300">Total Value:</span>
              <span className="text-2xl font-bold text-green-400">
                ${totalPrice.toFixed(2)}
              </span>
            </div>
            <button
              onClick={() => navigate('/cart')}
              className="bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-lg font-semibold transition-colors"
            >
              View Cart
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;