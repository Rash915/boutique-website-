import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Heart, ShoppingCart, Eye } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { getProductsByCategory, Product } from '@/data/mockProducts';

interface CollectionPageProps {
  category: string;
}

const PRICE_RANGES = [
  { label: 'Under ₹2,000', min: 0, max: 2000 },
  { label: '₹2,000 - ₹5,000', min: 2000, max: 5000 },
  { label: '₹5,000 - ₹10,000', min: 5000, max: 10000 },
  { label: '₹10,000 - ₹20,000', min: 10000, max: 20000 },
  { label: 'Above ₹20,000', min: 20000, max: Infinity }
];

const COLORS = ['Purple', 'Red', 'Navy', 'Green', 'Gold', 'Cream', 'Pink', 'Blue'];
const FABRICS = ['Silk', 'Cotton', 'Rayon', 'Net', 'Banarasi', 'Chanderi'];
const SIZES = ['S', 'M', 'L', 'XL', 'XXL'];

export const CollectionPage: React.FC<CollectionPageProps> = ({ category }) => {
  const navigate = useNavigate();
  const products = getProductsByCategory(category);
  
  const [priceRange, setPriceRange] = useState<{ min: number; max: number } | null>(null);
  const [selectedColors, setSelectedColors] = useState<string[]>([]);
  const [selectedFabrics, setSelectedFabrics] = useState<string[]>([]);
  const [selectedSizes, setSelectedSizes] = useState<string[]>([]);
  const [sortBy, setSortBy] = useState<'newest' | 'price-low' | 'price-high' | 'rating'>('newest');
  const [showFilters, setShowFilters] = useState(false);
  const [wishlist, setWishlist] = useState<string[]>([]);

  const filteredProducts = useMemo(() => {
    let result = [...products];

    // Price filter
    if (priceRange) {
      result = result.filter(p => {
        const price = p.discountPrice || p.price;
        return price >= priceRange.min && price <= priceRange.max;
      });
    }

    // Sorting
    switch (sortBy) {
      case 'price-low':
        result.sort((a, b) => (a.discountPrice || a.price) - (b.discountPrice || b.price));
        break;
      case 'price-high':
        result.sort((a, b) => (b.discountPrice || b.price) - (a.discountPrice || a.price));
        break;
      case 'rating':
        result.sort((a, b) => b.rating - a.rating);
        break;
      case 'newest':
      default:
        // Keep original order
        break;
    }

    return result;
  }, [products, priceRange, sortBy]);

  const categoryName = category.split('-').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ');

  const handleProductClick = (productId: string) => {
    navigate(`/product/${productId}`);
  };

  const handleWishlistToggle = (productId: string) => {
    setWishlist(prev => 
      prev.includes(productId) 
        ? prev.filter(id => id !== productId)
        : [...prev, productId]
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-purple-50">
      {/* Category Banner */}
      <motion.div 
        className="relative h-64 bg-gradient-to-r from-purple-600 to-pink-600 flex items-center justify-center overflow-hidden"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        <div className="absolute inset-0 bg-black opacity-40"></div>
        <motion.div 
          className="relative z-10 text-center"
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          <h1 className="text-5xl font-bold text-white mb-4">{categoryName}</h1>
          <p className="text-white text-lg">Discover our exclusive collection</p>
        </motion.div>
      </motion.div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar Filters */}
          <motion.div 
            className={`${showFilters ? 'block' : 'hidden'} lg:block`}
            initial={{ x: -20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.3 }}
          >
            <div className="bg-white rounded-lg shadow-lg p-6 sticky top-20 space-y-6">
              {/* Price Filter */}
              <div>
                <h3 className="text-lg font-bold text-gray-900 mb-4">Price Range</h3>
                <div className="space-y-2">
                  {PRICE_RANGES.map((range) => (
                    <label key={range.label} className="flex items-center gap-3 cursor-pointer hover:bg-purple-50 p-2 rounded">
                      <input
                        type="radio"
                        name="price"
                        value={range.label}
                        checked={priceRange?.min === range.min && priceRange?.max === range.max}
                        onChange={() => setPriceRange({ min: range.min, max: range.max })}
                        className="w-4 h-4 text-purple-600"
                      />
                      <span className="text-gray-700">{range.label}</span>
                    </label>
                  ))}
                  {priceRange && (
                    <button
                      onClick={() => setPriceRange(null)}
                      className="text-purple-600 hover:text-purple-700 text-sm font-semibold mt-2"
                    >
                      Clear Filter
                    </button>
                  )}
                </div>
              </div>

              {/* Sort */}
              <div className="border-t border-gray-200 pt-6">
                <h3 className="text-lg font-bold text-gray-900 mb-4">Sort By</h3>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as any)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                >
                  <option value="newest">Newest</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                  <option value="rating">Highest Rated</option>
                </select>
              </div>
            </div>
          </motion.div>

          {/* Products Grid */}
          <div className="lg:col-span-3">
            {/* Header */}
            <div className="flex justify-between items-center mb-8">
              <p className="text-gray-600">Showing {filteredProducts.length} products</p>
              <button
                onClick={() => setShowFilters(!showFilters)}
                className="lg:hidden bg-purple-600 text-white px-4 py-2 rounded-lg font-semibold"
              >
                {showFilters ? 'Hide Filters' : 'Show Filters'}
              </button>
            </div>

            {/* Products Grid */}
            {filteredProducts.length > 0 ? (
              <motion.div 
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ staggerChildren: 0.1 }}
              >
                {filteredProducts.map((product, index) => (
                  <motion.div
                    key={product.id}
                    className="group"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05 }}
                  >
                    {/* Product Card */}
                    <div className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300">
                      {/* Image Container */}
                      <div className="relative aspect-square overflow-hidden bg-gray-100">
                        <img
                          src={product.image}
                          alt={product.name}
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                        />

                        {/* Badge */}
                        {product.badge && (
                          <div className="absolute top-4 right-4 bg-gradient-to-r from-purple-500 to-pink-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
                            {product.badge}
                          </div>
                        )}

                        {/* Discount Badge */}
                        {product.discountPrice && (
                          <div className="absolute top-4 left-4 bg-red-500 text-white px-3 py-1 rounded-full text-sm font-bold">
                            -{Math.round(((product.price - product.discountPrice) / product.price) * 100)}%
                          </div>
                        )}

                        {/* Overlay Actions */}
                        <motion.div 
                          className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-40 transition-all flex items-center justify-center gap-4"
                          initial={{ opacity: 0 }}
                          whileHover={{ opacity: 1 }}
                        >
                          <motion.button
                            onClick={() => handleProductClick(product.id)}
                            className="bg-white text-purple-600 rounded-full p-3 shadow-lg hover:bg-purple-600 hover:text-white transition-all"
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.95 }}
                          >
                            <Eye size={24} />
                          </motion.button>
                          <motion.button
                            onClick={() => handleWishlistToggle(product.id)}
                            className="bg-white text-red-600 rounded-full p-3 shadow-lg hover:bg-red-600 hover:text-white transition-all"
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.95 }}
                          >
                            <Heart 
                              size={24} 
                              fill={wishlist.includes(product.id) ? 'currentColor' : 'none'}
                            />
                          </motion.button>
                          <motion.button
                            className="bg-purple-600 text-white rounded-full p-3 shadow-lg hover:bg-purple-700 transition-all"
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.95 }}
                          >
                            <ShoppingCart size={24} />
                          </motion.button>
                        </motion.div>
                      </div>

                      {/* Product Info */}
                      <div className="p-4">
                        <p className="text-xs text-purple-600 font-semibold mb-1 uppercase">{product.category}</p>
                        <h3 className="text-gray-900 font-semibold line-clamp-2 mb-2 group-hover:text-purple-600 cursor-pointer transition-colors" onClick={() => handleProductClick(product.id)}>
                          {product.name}
                        </h3>

                        {/* Rating */}
                        <div className="flex items-center gap-1 mb-3">
                          <div className="flex gap-0.5">
                            {[...Array(5)].map((_, i) => (
                              <span key={i} className={`text-lg ${i < Math.floor(product.rating) ? 'text-yellow-400' : 'text-gray-300'}`}>
                                ★
                              </span>
                            ))}
                          </div>
                          <span className="text-xs text-gray-600">({product.reviews})</span>
                        </div>

                        {/* Price */}
                        <div className="flex items-center gap-2">
                          <span className="text-lg font-bold text-purple-600">
                            ₹{product.discountPrice || product.price}
                          </span>
                          {product.discountPrice && (
                            <span className="text-sm text-gray-500 line-through">
                              ₹{product.price}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            ) : (
              <div className="text-center py-12">
                <p className="text-gray-600 text-lg">No products found matching your filters.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
