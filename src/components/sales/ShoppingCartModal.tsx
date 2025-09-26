import React from 'react';
import { X, ShoppingCart, Plus, Minus, Trash2, CreditCard } from 'lucide-react';
import type { Product } from './SalesInterface';

interface ShoppingCartModalProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: {[key: string]: number};
  products: Product[];
  onUpdateQuantity: (productId: string, quantity: number) => void;
  onRemoveItem: (productId: string) => void;
}

const ShoppingCartModal: React.FC<ShoppingCartModalProps> = ({
  isOpen,
  onClose,
  cartItems,
  products,
  onUpdateQuantity,
  onRemoveItem
}) => {
  if (!isOpen) return null;

  const cartProducts = products.filter(product => cartItems[product.id]);
  const totalAmount = cartProducts.reduce((sum, product) => {
    return sum + (product.sale_price * cartItems[product.id]);
  }, 0);
  const totalItems = Object.values(cartItems).reduce((sum, count) => sum + count, 0);

  const handleCheckout = () => {
    // Handle checkout logic here
    alert('Proceeding to checkout...');
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-xl shadow-xl max-w-2xl w-full max-h-[80vh] overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200 bg-gradient-to-r from-blue-50 to-green-50">
          <div className="flex items-center space-x-3">
            <div className="bg-blue-500 p-2 rounded-lg">
              <ShoppingCart className="h-6 w-6 text-white" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-gray-800">Shopping Cart</h2>
              <p className="text-gray-600">{totalItems} items</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <X className="h-6 w-6" />
          </button>
        </div>

        {/* Cart Items */}
        <div className="flex-1 overflow-y-auto max-h-96 p-6">
          {cartProducts.length === 0 ? (
            <div className="text-center py-12">
              <ShoppingCart className="h-16 w-16 text-gray-300 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-800 mb-2">Your cart is empty</h3>
              <p className="text-gray-600">Add some products to get started</p>
            </div>
          ) : (
            <div className="space-y-4">
              {cartProducts.map((product) => (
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
                        <ShoppingCart className="h-6 w-6 text-blue-400" />
                      </div>
                    )}
                  </div>

                  {/* Product Details */}
                  <div className="flex-1 min-w-0">
                    <h4 className="font-semibold text-gray-800 truncate">{product.name}</h4>
                    <p className="text-sm text-gray-600">{product.capacity_liters}L • {product.color}</p>
                    <p className="text-lg font-bold text-green-600">${product.sale_price.toFixed(2)}</p>
                  </div>

                  {/* Quantity Controls */}
                  <div className="flex items-center space-x-2">
                    <button
                      onClick={() => onUpdateQuantity(product.id, cartItems[product.id] - 1)}
                      className="p-1 text-gray-600 hover:text-gray-800 hover:bg-gray-200 rounded transition-colors"
                    >
                      <Minus className="h-4 w-4" />
                    </button>
                    <span className="w-12 text-center font-medium">{cartItems[product.id]}</span>
                    <button
                      onClick={() => onUpdateQuantity(product.id, cartItems[product.id] + 1)}
                      disabled={cartItems[product.id] >= product.stock_quantity}
                      className="p-1 text-gray-600 hover:text-gray-800 hover:bg-gray-200 rounded transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      <Plus className="h-4 w-4" />
                    </button>
                  </div>

                  {/* Remove Button */}
                  <button
                    onClick={() => onRemoveItem(product.id)}
                    className="p-2 text-red-600 hover:text-red-800 hover:bg-red-50 rounded-lg transition-colors"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        {cartProducts.length > 0 && (
          <div className="p-6 border-t border-gray-200 bg-gray-50">
            {/* Order Summary */}
            <div className="mb-4">
              <div className="flex justify-between items-center mb-2">
                <span className="text-gray-600">Subtotal ({totalItems} items)</span>
                <span className="font-semibold">${totalAmount.toFixed(2)}</span>
              </div>
              <div className="flex justify-between items-center mb-2">
                <span className="text-gray-600">Shipping</span>
                <span className="font-semibold text-green-600">Free</span>
              </div>
              <div className="flex justify-between items-center text-lg font-bold pt-2 border-t border-gray-300">
                <span>Total</span>
                <span className="text-green-600">${totalAmount.toFixed(2)}</span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex space-x-3">
              <button
                onClick={onClose}
                className="flex-1 px-6 py-3 text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
              >
                Continue Shopping
              </button>
              <button
                onClick={handleCheckout}
                className="flex-1 bg-gradient-to-r from-blue-600 to-green-500 text-white px-6 py-3 rounded-lg flex items-center justify-center space-x-2 hover:from-blue-700 hover:to-green-600 transition-all"
              >
                <CreditCard className="h-5 w-5" />
                <span>Checkout</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ShoppingCartModal;