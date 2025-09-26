import React, { useState } from 'react';
import { Search, ShoppingCart, Heart, User, Grid2x2 as Grid, List, Filter, Star } from 'lucide-react';
import ProductGrid from './ProductGrid';
import ShoppingCartModal from './ShoppingCartModal';
import WishlistModal from './WishlistModal';
import ProductDetailsModal from './ProductDetailsModal';

export interface Product {
  id: string;
  name: string;
  reference: string;
  capacity_liters: number;
  color: string;
  sale_price: number;
  stock_quantity: number;
  description: string;
  image_url?: string;
  rating?: number;
  characteristics?: string[];
}

const SalesInterface: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [cartItems, setCartItems] = useState<{[key: string]: number}>({});
  const [wishlistItems, setWishlistItems] = useState<Set<string>>(new Set());
  const [sortBy, setSortBy] = useState<'name' | 'price' | 'rating'>('name');
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 500]);

  // Mock products data
  const mockProducts: Product[] = [
    {
      id: '1',
      name: 'Seal-It Bowl 2.5L',
      reference: 'TW-SB-2.5L-001',
      capacity_liters: 2.5,
      color: 'Blue',
      sale_price: 89.90,
      stock_quantity: 45,
      description: 'Perfect for storing leftovers and meal prep. Features our signature airtight seal.',
      image_url: 'https://images.pexels.com/photos/4099238/pexels-photo-4099238.jpeg?auto=compress&cs=tinysrgb&w=400',
      rating: 4.8,
      characteristics: ['Airtight', 'Microwave Safe', 'BPA Free']
    },
    {
      id: '2',
      name: 'FreshKeeper Container Set',
      reference: 'TW-FK-SET-002',
      capacity_liters: 1.2,
      color: 'Clear',
      sale_price: 129.90,
      stock_quantity: 23,
      description: 'Complete set of 4 containers perfect for fresh storage and organization.',
      image_url: 'https://images.pexels.com/photos/4226769/pexels-photo-4226769.jpeg?auto=compress&cs=tinysrgb&w=400',
      rating: 4.6,
      characteristics: ['Stackable', 'Dishwasher Safe', 'BPA Free']
    },
    {
      id: '3',
      name: 'Modular Mates Square 1.1L',
      reference: 'TW-MM-1.1L-003',
      capacity_liters: 1.1,
      color: 'White',
      sale_price: 65.90,
      stock_quantity: 78,
      description: 'Stackable container perfect for pantry organization and dry goods storage.',
      image_url: 'https://images.pexels.com/photos/4099354/pexels-photo-4099354.jpeg?auto=compress&cs=tinysrgb&w=400',
      rating: 4.7,
      characteristics: ['Stackable', 'Airtight', 'BPA Free']
    },
    {
      id: '4',
      name: 'TupperCare Water Bottle 500ml',
      reference: 'TW-WB-500ML-004',
      capacity_liters: 0.5,
      color: 'Green',
      sale_price: 45.90,
      stock_quantity: 156,
      description: 'Perfect water bottle for daily hydration with leak-proof technology.',
      image_url: 'https://images.pexels.com/photos/6621447/pexels-photo-6621447.jpeg?auto=compress&cs=tinysrgb&w=400',
      rating: 4.5,
      characteristics: ['BPA Free', 'Leak-proof', 'Dishwasher Safe']
    },
    {
      id: '5',
      name: 'Wonderlier Bowl 1.5L',
      reference: 'TW-WB-1.5L-005',
      capacity_liters: 1.5,
      color: 'Purple',
      sale_price: 75.90,
      stock_quantity: 89,
      description: 'Versatile bowl with secure seal for soups, salads, and more.',
      image_url: 'https://images.pexels.com/photos/4226769/pexels-photo-4226769.jpeg?auto=compress&cs=tinysrgb&w=400',
      rating: 4.7,
      characteristics: ['Airtight', 'Microwave Safe', 'Dishwasher Safe', 'BPA Free']
    },
    {
      id: '6',
      name: 'Cereal Storer 4.2L',
      reference: 'TW-CS-4.2L-006',
      capacity_liters: 4.2,
      color: 'Clear',
      sale_price: 95.90,
      stock_quantity: 34,
      description: 'Large capacity container perfect for cereals and bulk items.',
      image_url: 'https://images.pexels.com/photos/4099354/pexels-photo-4099354.jpeg?auto=compress&cs=tinysrgb&w=400',
      rating: 4.6,
      characteristics: ['Airtight', 'Stackable', 'BPA Free', 'Dishwasher Safe']
    }
  ];

  const filteredProducts = mockProducts.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         product.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesPrice = product.sale_price >= priceRange[0] && product.sale_price <= priceRange[1];
    return matchesSearch && matchesPrice;
  }).sort((a, b) => {
    switch (sortBy) {
      case 'price':
        return a.sale_price - b.sale_price;
      case 'rating':
        return (b.rating || 0) - (a.rating || 0);
      default:
        return a.name.localeCompare(b.name);
    }
  });

  const addToCart = (productId: string, quantity: number = 1) => {
    setCartItems(prev => ({
      ...prev,
      [productId]: (prev[productId] || 0) + quantity
    }));
  };

  const removeFromCart = (productId: string) => {
    setCartItems(prev => {
      const newCart = { ...prev };
      delete newCart[productId];
      return newCart;
    });
  };

  const updateCartQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId);
    } else {
      setCartItems(prev => ({
        ...prev,
        [productId]: quantity
      }));
    }
  };

  const toggleWishlist = (productId: string) => {
    setWishlistItems(prev => {
      const newWishlist = new Set(prev);
      if (newWishlist.has(productId)) {
        newWishlist.delete(productId);
      } else {
        newWishlist.add(productId);
      }
      return newWishlist;
    });
  };

  const cartCount = Object.values(cartItems).reduce((sum, count) => sum + count, 0);
  const wishlistCount = wishlistItems.size;

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-blue-600 via-purple-600 to-green-500 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl font-bold mb-4">Premium Tupperware Collection</h1>
          <p className="text-xl text-blue-100 mb-8">Discover quality storage solutions for your home</p>
          
          {/* Search Bar */}
          <div className="max-w-2xl mx-auto relative">
            <Search className="absolute left-4 top-4 h-5 w-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search for products..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-4 rounded-2xl text-gray-800 text-lg shadow-lg focus:outline-none focus:ring-4 focus:ring-white/50"
            />
          </div>
        </div>
      </div>

      {/* Navigation & Filters */}
      <div className="bg-white shadow-lg border-b border-gray-200 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Filter Controls */}
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <Filter className="h-4 w-4 text-gray-600" />
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as any)}
                  className="px-3 py-1 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500"
                >
                  <option value="name">Sort by Name</option>
                  <option value="price">Sort by Price</option>
                  <option value="rating">Sort by Rating</option>
                </select>
              </div>
              
              <div className="flex items-center space-x-2 text-sm text-gray-600">
                <span>Price:</span>
                <input
                  type="range"
                  min="0"
                  max="500"
                  value={priceRange[1]}
                  onChange={(e) => setPriceRange([0, parseInt(e.target.value)])}
                  className="w-24"
                />
                <span>${priceRange[1]}</span>
              </div>

              <div className="text-sm text-gray-600">
                {filteredProducts.length} products
              </div>
            </div>

            {/* View Controls & Actions */}
            <div className="flex items-center space-x-4">
              {/* View Mode Toggle */}
              <div className="flex bg-gray-100 rounded-lg p-1">
                <button
                  onClick={() => setViewMode('grid')}
                  className={`p-2 rounded-md transition-colors ${
                    viewMode === 'grid' ? 'bg-white text-blue-600 shadow-sm' : 'text-gray-600'
                  }`}
                >
                  <Grid className="h-4 w-4" />
                </button>
                <button
                  onClick={() => setViewMode('list')}
                  className={`p-2 rounded-md transition-colors ${
                    viewMode === 'list' ? 'bg-white text-blue-600 shadow-sm' : 'text-gray-600'
                  }`}
                >
                  <List className="h-4 w-4" />
                </button>
              </div>

              {/* Wishlist Button */}
              <button
                onClick={() => setIsWishlistOpen(true)}
                className="relative p-2 text-gray-600 hover:text-red-500 transition-colors"
              >
                <Heart className="h-6 w-6" />
                {wishlistCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                    {wishlistCount}
                  </span>
                )}
              </button>

              {/* Cart Button */}
              <button
                onClick={() => setIsCartOpen(true)}
                className="relative p-2 text-gray-600 hover:text-blue-500 transition-colors"
              >
                <ShoppingCart className="h-6 w-6" />
                {cartCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-blue-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                    {cartCount}
                  </span>
                )}
              </button>

              {/* User Account */}
              <button className="p-2 text-gray-600 hover:text-green-500 transition-colors">
                <User className="h-6 w-6" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <ProductGrid
          products={filteredProducts}
          viewMode={viewMode}
          onAddToCart={addToCart}
          onToggleWishlist={toggleWishlist}
          onProductClick={setSelectedProduct}
          cartItems={cartItems}
          wishlistItems={wishlistItems}
        />
      </main>

      {/* Modals */}
      <ShoppingCartModal
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cartItems}
        products={mockProducts}
        onUpdateQuantity={updateCartQuantity}
        onRemoveItem={removeFromCart}
      />

      <WishlistModal
        isOpen={isWishlistOpen}
        onClose={() => setIsWishlistOpen(false)}
        wishlistItems={wishlistItems}
        products={mockProducts}
        onAddToCart={addToCart}
        onRemoveFromWishlist={toggleWishlist}
      />

      {selectedProduct && (
        <ProductDetailsModal
          product={selectedProduct}
          onClose={() => setSelectedProduct(null)}
          onAddToCart={addToCart}
          onToggleWishlist={toggleWishlist}
          isInWishlist={wishlistItems.has(selectedProduct.id)}
          cartQuantity={cartItems[selectedProduct.id] || 0}
        />
      )}
    </div>
  );
};

export default SalesInterface;