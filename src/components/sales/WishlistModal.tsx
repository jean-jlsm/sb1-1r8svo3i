import React from 'react';
import { X, Heart, ShoppingCart, Trash2 } from 'lucide-react';
import type { Product } from './SalesInterface';

interface WishlistModalProps {
  isOpen: boolean;
  onClose: () => void;
  wishlistItems: Set<string>;
  products: Product[];
  onAddToCart: (productId: string) => void;
  onRemoveFromWishlist: (productId: string) => void;
}

const WishlistModal: React.FC<WishlistModalProps> = ({
  isOpen,
  onClose,
  wishlistItems,
  products,
  onAddToCart,
  onRemoveFromWishlist
}) => {
  if (!isOpen) return null;

  const wishlistProducts = products.filter(product => wishlistItems.has(product.id));

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-xl shadow-xl max-w-2xl w-full max-h-[80vh] overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200 bg-gradient-to-r from-red-50 to-pink-50">
          <div className="flex items-center space-x-3">
            <div className="bg-red-500 p-2 rounded-lg">
              <Heart className="h-6 w-6 text-white" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-gray-800">Wishlist</h2>
              <p className="text-gray-600">{wishlistProducts.length} items</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <X className="h-6 w-6" />
          </button>
        </div>

        {/* Wishlist Items */}
        <div className="flex-1 overflow-y-auto max-h-96 p-6">
          {wishlistProducts.length === 0 ? (
            <div className="text-center py-12">
              <Heart className="h-16 w-16 text-gray-300 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-800 mb-2">Your wishlist is empty</h3>
              <p className="text-gray-600">Save items you love for later</p>
            </div>
          ) : (
            <div className="space-y-4">
              {wishlistProducts.map((product) => (
                <div key={product.id} className="flex items-center space-x-4 p-4 bg-gray-50 rounded-lg">
                  {/* Product Image */}
                  <div className="w-16 h-16 rounded-lg overflow-hidden bg-gradient-to-br from-blue-100 to-green-100 flex-shrink-0">
                    {product.image_url ? (
                      <img
                        src={product.image_url}
                        alt={product.name}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center">
                        <Heart className="h-6 w-6 text-red-400" />
                      </div>
                    )}
                  </div>

                  {/* Product Details */}
                  <div className="flex-1 min-w-0">
                    <h4 className="font-semibold text-gray-800 truncate">{product.name}</h4>
                    <p className="text-sm text-gray-600">{product.capacity_liters}L • {product.color}</p>
                    <p className="text-lg font-bold text-green-600">${product.sale_price.toFixed(2)}</p>
                    
                    {/* Stock Status */}
                    <div className="mt-1">
                      <span className={`px-2 py-1 text-xs rounded-full ${
                        product.stock_quantity > 0 
                          ? 'bg-green-100 text-green-800' 
                          : 'bg-red-100 text-red-800'
                      }`}>
                        {product.stock_quantity > 0 
                          ? `${product.stock_quantity} in stock` 
                          : 'Out of stock'
                        }
                      </span>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex items-center space-x-2">
                    <button
                      onClick={() => onAddToCart(product.id)}
                      disabled={product.stock_quantity === 0}
                      className="p-2 text-blue-600 hover:text-blue-800 hover:bg-blue-50 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                      title="Add to Cart"
                    >
                      <ShoppingCart className="h-4 w-4" />
                    </button>
                    <button
                      onClick={() => onRemoveFromWishlist(product.id)}
                      className="p-2 text-red-600 hover:text-red-800 hover:bg-red-50 rounded-lg transition-colors"
                      title="Remove from Wishlist"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        {wishlistProducts.length > 0 && (
          <div className="p-6 border-t border-gray-200 bg-gray-50">
            <div className="flex space-x-3">
              <button
                onClick={onClose}
                className="flex-1 px-6 py-3 text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
              >
                Continue Shopping
              </button>
              <button
                onClick={() => {
                  // Add all wishlist items to cart
                  wishlistProducts.forEach(product => {
                    if (product.stock_quantity > 0) {
                      onAddToCart(product.id);
                    }
                  });
                  onClose();
                }}
                className="flex-1 bg-gradient-to-r from-red-500 to-pink-500 text-white px-6 py-3 rounded-lg flex items-center justify-center space-x-2 hover:from-red-600 hover:to-pink-600 transition-all"
              >
                <ShoppingCart className="h-5 w-5" />
                <span>Add All to Cart</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default WishlistModal;