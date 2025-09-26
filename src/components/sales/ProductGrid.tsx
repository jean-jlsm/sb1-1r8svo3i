import React from 'react';
import { ShoppingCart, Heart, Star, Package } from 'lucide-react';
import type { Product } from './SalesInterface';

interface ProductGridProps {
  products: Product[];
  viewMode: 'grid' | 'list';
  onAddToCart: (productId: string) => void;
  onToggleWishlist: (productId: string) => void;
  onProductClick: (product: Product) => void;
  cartItems: {[key: string]: number};
  wishlistItems: Set<string>;
}

const ProductGrid: React.FC<ProductGridProps> = ({
  products,
  viewMode,
  onAddToCart,
  onToggleWishlist,
  onProductClick,
  cartItems,
  wishlistItems
}) => {
  const renderStars = (rating?: number) => {
    if (!rating) return null;
    
    return (
      <div className="flex items-center space-x-1">
        {[1, 2, 3, 4, 5].map((star) => (
          <Star
            key={star}
            className={`h-4 w-4 ${
              star <= rating ? 'text-yellow-400 fill-current' : 'text-gray-300'
            }`}
          />
        ))}
        <span className="text-sm text-gray-600 ml-1">({rating})</span>
      </div>
    );
  };

  if (viewMode === 'list') {
    return (
      <div className="space-y-4">
        {products.map((product) => (
          <div
            key={product.id}
            className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden hover:shadow-lg transition-all duration-200"
          >
            <div className="flex">
              {/* Product Image */}
              <div className="w-48 h-48 relative overflow-hidden bg-gradient-to-br from-blue-100 to-green-100">
                {product.image_url ? (
                  <img
                    src={product.image_url}
                    alt={product.name}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center">
                    <Package className="h-16 w-16 text-blue-400" />
                  </div>
                )}
                
                {/* Wishlist Button */}
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onToggleWishlist(product.id);
                  }}
                  className={`absolute top-3 right-3 p-2 rounded-full transition-colors ${
                    wishlistItems.has(product.id)
                      ? 'bg-red-500 text-white'
                      : 'bg-white/80 text-gray-600 hover:bg-red-500 hover:text-white'
                  }`}
                >
                  <Heart className="h-4 w-4" />
                </button>

                {/* Stock Badge */}
                <div className="absolute bottom-3 left-3">
                  <span className={`px-2 py-1 text-xs rounded-full font-medium ${
                    product.stock_quantity > 20 
                      ? 'bg-green-100 text-green-800' 
                      : 'bg-red-100 text-red-800'
                  }`}>
                    {product.stock_quantity} in stock
                  </span>
                </div>
              </div>

              {/* Product Details */}
              <div className="flex-1 p-6">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 
                      className="text-xl font-bold text-gray-800 mb-2 cursor-pointer hover:text-blue-600"
                      onClick={() => onProductClick(product)}
                    >
                      {product.name}
                    </h3>
                    <p className="text-gray-600 mb-2">Ref: {product.reference}</p>
                    {renderStars(product.rating)}
                  </div>
                  <div className="text-right">
                    <p className="text-3xl font-bold text-green-600">${product.sale_price.toFixed(2)}</p>
                  </div>
                </div>

                <div className="flex items-center space-x-4 mb-4 text-sm text-gray-600">
                  <span>{product.capacity_liters}L</span>
                  <span>•</span>
                  <span>{product.color}</span>
                </div>

                <p className="text-gray-700 mb-4 line-clamp-2">{product.description}</p>

                {/* Characteristics */}
                {product.characteristics && (
                  <div className="flex flex-wrap gap-2 mb-4">
                    {product.characteristics.map((char) => (
                      <span key={char} className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-full">
                        {char}
                      </span>
                    ))}
                  </div>
                )}

                {/* Actions */}
                <div className="flex items-center space-x-3">
                  <button
                    onClick={() => onAddToCart(product.id)}
                    disabled={product.stock_quantity === 0}
                    className="flex-1 bg-gradient-to-r from-blue-600 to-green-500 text-white px-6 py-3 rounded-lg flex items-center justify-center space-x-2 hover:from-blue-700 hover:to-green-600 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <ShoppingCart className="h-4 w-4" />
                    <span>Add to Cart</span>
                  </button>
                  
                  {cartItems[product.id] && (
                    <div className="bg-blue-50 text-blue-700 px-3 py-2 rounded-lg text-sm font-medium">
                      In cart: {cartItems[product.id]}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    );
  }

  // Grid view
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {products.map((product) => (
        <div
          key={product.id}
          className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden hover:shadow-lg transition-all duration-200 group"
        >
          {/* Product Image */}
          <div className="relative h-64 overflow-hidden bg-gradient-to-br from-blue-100 to-green-100">
            {product.image_url ? (
              <img
                src={product.image_url}
                alt={product.name}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center">
                <Package className="h-16 w-16 text-blue-400" />
              </div>
            )}
            
            {/* Wishlist Button */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                onToggleWishlist(product.id);
              }}
              className={`absolute top-3 right-3 p-2 rounded-full transition-colors ${
                wishlistItems.has(product.id)
                  ? 'bg-red-500 text-white'
                  : 'bg-white/80 text-gray-600 hover:bg-red-500 hover:text-white'
              }`}
            >
              <Heart className="h-4 w-4" />
            </button>

            {/* Stock Badge */}
            <div className="absolute bottom-3 left-3">
              <span className={`px-2 py-1 text-xs rounded-full font-medium ${
                product.stock_quantity > 20 
                  ? 'bg-green-100 text-green-800' 
                  : 'bg-red-100 text-red-800'
              }`}>
                {product.stock_quantity} left
              </span>
            </div>
          </div>

          {/* Product Details */}
          <div className="p-4">
            <h3 
              className="font-bold text-gray-800 text-lg mb-2 cursor-pointer hover:text-blue-600 transition-colors"
              onClick={() => onProductClick(product)}
            >
              {product.name}
            </h3>
            
            <div className="flex items-center justify-between mb-2">
              {renderStars(product.rating)}
            </div>
            
            <div className="flex items-center space-x-2 text-sm text-gray-600 mb-3">
              <span>{product.capacity_liters}L</span>
              <span>•</span>
              <span>{product.color}</span>
            </div>
            
            <p className="text-gray-600 text-sm mb-4 line-clamp-2">{product.description}</p>
            
            {/* Price */}
            <div className="flex items-center justify-between mb-4">
              <span className="text-2xl font-bold text-green-600">${product.sale_price.toFixed(2)}</span>
            </div>

            {/* Actions */}
            <button
              onClick={() => onAddToCart(product.id)}
              disabled={product.stock_quantity === 0}
              className="w-full bg-gradient-to-r from-blue-600 to-green-500 text-white py-3 rounded-lg flex items-center justify-center space-x-2 hover:from-blue-700 hover:to-green-600 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <ShoppingCart className="h-4 w-4" />
              <span>Add to Cart</span>
            </button>
            
            {cartItems[product.id] && (
              <div className="mt-2 bg-blue-50 text-blue-700 px-3 py-2 rounded-lg text-sm font-medium text-center">
                In cart: {cartItems[product.id]}
              </div>
            )}
          </div>
        </div>
      ))}
    </div>
  );
};

export default ProductGrid;