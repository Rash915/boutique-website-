import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Heart, Share2, Star, Truck, ShieldCheck, RotateCcw } from 'lucide-react';
import { Product } from '@/data/mockProducts';

interface ProductDetailProps {
  product: Product;
}

export const ProductDetail: React.FC<ProductDetailProps> = ({ product }) => {
  const navigate = useNavigate();
  const [selectedSize, setSelectedSize] = useState<string>('');
  const [quantity, setQuantity] = useState(1);
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [activeImageTab, setActiveImageTab] = useState<'main' | 'front' | 'side' | 'back' | 'full'>('main');

  const discount = product.discountPrice 
    ? Math.round(((product.price - product.discountPrice) / product.price) * 100)
    : 0;

  const imageVariants = {
    initial: { opacity: 0, scale: 0.95 },
    animate: { opacity: 1, scale: 1 },
    transition: { duration: 0.3 }
  };

  const containerVariants = {
    initial: { opacity: 0 },
    animate: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.5 },
  };

  const handleAddToCart = () => {
    if (!selectedSize) {
      alert('Please select a size');
      return;
    }
    // Cart logic will be implemented later
    console.log('Added to cart:', { product: product.id, size: selectedSize, quantity });
  };

  const handleBuyNow = () => {
    if (!selectedSize) {
      alert('Please select a size');
      return;
    }
    // Navigate to checkout page
    navigate('/checkout', {
      state: {
        product: product.id,
        size: selectedSize,
        quantity: quantity
      }
    });
  };

  return (
    <motion.div 
      className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-purple-50 py-12 px-4 sm:px-6 lg:px-8"
      initial="initial"
      animate="animate"
      variants={containerVariants}
    >
      <div className="max-w-7xl mx-auto">
        {/* Breadcrumb */}
        <motion.div variants={itemVariants} className="mb-8 text-sm text-gray-600">
          Home / Products / {product.category.charAt(0).toUpperCase() + product.category.slice(1)} / {product.name}
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Product Images */}
          <motion.div variants={itemVariants} className="space-y-6">
            {/* Main Image */}
            <motion.div 
              className="relative bg-white rounded-lg overflow-hidden shadow-lg border border-purple-100"
              variants={imageVariants}
            >
              <div className="aspect-square overflow-hidden relative">
                <motion.img
                  key={activeImageTab}
                  src={activeImageTab === 'main' ? product.image : product.images[activeImageTab]}
                  alt={product.name}
                  className="w-full h-full object-cover"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.3 }}
                />
                
                {/* Discount Badge */}
                {discount > 0 && (
                  <div className="absolute top-4 right-4 bg-gradient-to-r from-red-500 to-red-600 text-white px-4 py-2 rounded-full font-bold shadow-lg">
                    -{discount}%
                  </div>
                )}

                {/* Stock Badge */}
                <div className={`absolute bottom-4 left-4 px-4 py-2 rounded-full font-semibold ${
                  product.inStock 
                    ? 'bg-green-100 text-green-700' 
                    : 'bg-red-100 text-red-700'
                }`}>
                  {product.inStock ? 'In Stock' : 'Out of Stock'}
                </div>
              </div>

              {/* Image Tabs */}
              <div className="grid grid-cols-5 gap-2 p-4 bg-white border-t border-gray-200">
                <motion.button
                  onClick={() => setActiveImageTab('main')}
                  className={`relative aspect-square rounded-lg overflow-hidden border-2 transition-all ${
                    activeImageTab === 'main' 
                      ? 'border-purple-500 shadow-lg' 
                      : 'border-gray-200 hover:border-purple-300'
                  }`}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <img
                    src={product.image}
                    alt="Main Product"
                    className="w-full h-full object-cover"
                  />
                  <span className="absolute inset-0 flex items-center justify-center text-xs text-gray-600 bg-white bg-opacity-50">
                    Main
                  </span>
                </motion.button>
                {(Object.keys(product.images) as Array<keyof typeof product.images>).map((key) => (
                  <motion.button
                    key={key}
                    onClick={() => setActiveImageTab(key)}
                    className={`relative aspect-square rounded-lg overflow-hidden border-2 transition-all ${
                      activeImageTab === key 
                        ? 'border-purple-500 shadow-lg' 
                        : 'border-gray-200 hover:border-purple-300'
                    }`}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <img
                      src={product.images[key]}
                      alt={`View ${key}`}
                      className="w-full h-full object-cover"
                    />
                    <span className="absolute inset-0 flex items-center justify-center text-xs text-gray-600 bg-white bg-opacity-50 capitalize">
                      {key}
                    </span>
                  </motion.button>
                ))}
              </div>
            </motion.div>

            {/* Zoom Images */}
            <div className="grid grid-cols-2 gap-4">
              <motion.div
                className="rounded-lg overflow-hidden shadow-lg border border-purple-100"
                variants={imageVariants}
                whileHover={{ scale: 1.05 }}
              >
                <img src={product.fabricZoom} alt="Fabric Zoom" className="w-full h-48 object-cover" />
                <p className="bg-white p-3 text-center text-sm font-semibold text-purple-700">Fabric Zoom</p>
              </motion.div>
              <motion.div
                className="rounded-lg overflow-hidden shadow-lg border border-purple-100"
                variants={imageVariants}
                whileHover={{ scale: 1.05 }}
              >
                <img src={product.embroideryZoom} alt="Embroidery Zoom" className="w-full h-48 object-cover" />
                <p className="bg-white p-3 text-center text-sm font-semibold text-purple-700">Embroidery Zoom</p>
              </motion.div>
            </div>
          </motion.div>

          {/* Product Details */}
          <motion.div variants={itemVariants} className="space-y-6">
            {/* Badge */}
            {product.badge && (
              <motion.div
                className="inline-block"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
              >
                <span className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-4 py-1 rounded-full text-sm font-semibold">
                  {product.badge}
                </span>
              </motion.div>
            )}

            {/* Product Name */}
            <div>
              <h1 className="text-4xl font-bold text-gray-900 mb-2" style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700 }}>{product.name}</h1>
              <p className="text-gray-600" style={{ fontFamily: "'Jost', sans-serif", fontWeight: 500, letterSpacing: "0.05em" }}>{product.category.toUpperCase()}</p>
            </div>

            {/* Rating */}
            <motion.div variants={itemVariants} className="flex items-center gap-4">
              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    size={20}
                    className={i < Math.floor(product.rating) ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}
                  />
                ))}
              </div>
              <span className="font-semibold text-gray-700">{product.rating}</span>
              <span className="text-gray-600">({product.reviews} reviews)</span>
            </motion.div>

            {/* Price */}
            <motion.div variants={itemVariants} className="space-y-2">
              <div className="flex items-center gap-4">
                <span className="text-3xl font-bold text-purple-600">
                  ₹{product.discountPrice || product.price}
                </span>
                {product.discountPrice && (
                  <span className="text-xl text-gray-500 line-through">
                    ₹{product.price}
                  </span>
                )}
              </div>
              <p className="text-sm text-gray-600">Free shipping on orders over ₹500</p>
            </motion.div>

            {/* Product Details Grid */}
            <motion.div variants={itemVariants} className="grid grid-cols-2 gap-4 py-4 border-y border-gray-200" style={{ fontFamily: "'Jost', sans-serif" }}>
              <div className="space-y-2">
                <p className="text-sm text-gray-600">Fabric</p>
                <p className="font-semibold text-gray-900">{product.fabric}</p>
              </div>
              <div className="space-y-2">
                <p className="text-sm text-gray-600">Color</p>
                <p className="font-semibold text-gray-900">{product.color}</p>
              </div>
              <div className="space-y-2">
                <p className="text-sm text-gray-600">Occasion</p>
                <p className="font-semibold text-gray-900">{product.occasion}</p>
              </div>
              <div className="space-y-2">
                <p className="text-sm text-gray-600">Work Type</p>
                <p className="font-semibold text-gray-900">{product.workType}</p>
              </div>
            </motion.div>

            {/* Size Selection */}
            <motion.div variants={itemVariants} className="space-y-4">
              <h3 className="text-lg font-semibold text-gray-900" style={{ fontFamily: "'Playfair Display', serif", fontWeight: 600 }}>Select Size</h3>
              <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
                {product.sizes.map((size) => (
                  <motion.button
                    key={size.size}
                    onClick={() => setSelectedSize(size.size)}
                    disabled={!size.available}
                    className={`py-2 px-3 rounded-lg font-semibold transition-all ${
                      selectedSize === size.size
                        ? 'bg-purple-600 text-white shadow-lg'
                        : size.available
                        ? 'bg-gray-100 text-gray-900 hover:bg-purple-100'
                        : 'bg-gray-50 text-gray-400 cursor-not-allowed'
                    }`}
                    whileHover={size.available ? { scale: 1.05 } : {}}
                    whileTap={size.available ? { scale: 0.95 } : {}}
                  >
                    {size.size}
                  </motion.button>
                ))}
              </div>
            </motion.div>

            {/* Quantity */}
            <motion.div variants={itemVariants} className="space-y-4">
              <h3 className="text-lg font-semibold text-gray-900" style={{ fontFamily: "'Playfair Display', serif", fontWeight: 600 }}>Quantity</h3>
              <div className="flex items-center gap-4">
                <motion.button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="w-10 h-10 rounded-lg border border-gray-300 flex items-center justify-center hover:bg-gray-100"
                  whileTap={{ scale: 0.9 }}
                >
                  −
                </motion.button>
                <span className="text-xl font-semibold w-8 text-center">{quantity}</span>
                <motion.button
                  onClick={() => setQuantity(quantity + 1)}
                  className="w-10 h-10 rounded-lg border border-gray-300 flex items-center justify-center hover:bg-gray-100"
                  whileTap={{ scale: 0.9 }}
                >
                  +
                </motion.button>
              </div>
            </motion.div>

            {/* Action Buttons */}
            <motion.div variants={itemVariants} className="grid grid-cols-2 gap-4 pt-4">
              <motion.button
                onClick={handleAddToCart}
                className="py-3 px-4 rounded-lg bg-purple-600 text-white font-semibold hover:bg-purple-700 transition-all flex items-center justify-center gap-2"
                whileHover={{ scale: 1.05, boxShadow: '0 10px 25px rgba(168, 85, 247, 0.3)' }}
                whileTap={{ scale: 0.95 }}
              >
                Add to Cart
              </motion.button>
              <motion.button
                onClick={handleBuyNow}
                className="py-3 px-4 rounded-lg border-2 border-purple-600 text-purple-600 font-semibold hover:bg-purple-50 transition-all"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Buy Now
              </motion.button>
            </motion.div>

            {/* Wishlist & Share */}
            <motion.div variants={itemVariants} className="flex gap-4">
              <motion.button
                onClick={() => setIsWishlisted(!isWishlisted)}
                className={`flex-1 py-3 px-4 rounded-lg border-2 font-semibold transition-all flex items-center justify-center gap-2 ${
                  isWishlisted
                    ? 'bg-red-50 border-red-500 text-red-500'
                    : 'border-gray-300 text-gray-700 hover:border-red-500'
                }`}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Heart size={20} fill={isWishlisted ? 'currentColor' : 'none'} />
                Wishlist
              </motion.button>
              <motion.button
                className="flex-1 py-3 px-4 rounded-lg border-2 border-gray-300 text-gray-700 font-semibold hover:border-purple-500 transition-all flex items-center justify-center gap-2"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Share2 size={20} />
                Share
              </motion.button>
            </motion.div>

            {/* Trust Badges */}
            <motion.div variants={itemVariants} className="grid grid-cols-3 gap-4 py-4 border-t border-gray-200">
              <div className="flex flex-col items-center gap-2">
                <Truck className="text-purple-600" size={24} />
                <p className="text-xs text-center text-gray-600">Free Delivery</p>
              </div>
              <div className="flex flex-col items-center gap-2">
                <ShieldCheck className="text-purple-600" size={24} />
                <p className="text-xs text-center text-gray-600">Secure Payment</p>
              </div>
              <div className="flex flex-col items-center gap-2">
                <RotateCcw className="text-purple-600" size={24} />
                <p className="text-xs text-center text-gray-600">Easy Returns</p>
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* Additional Information Tabs */}
        <motion.div variants={itemVariants} className="mt-16 space-y-8">
          {/* Description */}
          <div className="bg-white rounded-lg p-8 shadow-lg border border-purple-100">
            <h2 className="text-2xl font-bold text-gray-900 mb-4" style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700 }}>Product Description</h2>
            <p className="text-gray-700 leading-relaxed">{product.description}</p>
          </div>

          {/* Care Instructions */}
          <div className="bg-white rounded-lg p-8 shadow-lg border border-purple-100">
            <h2 className="text-2xl font-bold text-gray-900 mb-4" style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700 }}>Care Instructions</h2>
            <p className="text-gray-700 leading-relaxed">{product.careInstructions}</p>
          </div>

          {/* Delivery Information */}
          <div className="bg-white rounded-lg p-8 shadow-lg border border-purple-100">
            <h2 className="text-2xl font-bold text-gray-900 mb-4" style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700 }}>Delivery Information</h2>
            <p className="text-gray-700">Estimated delivery within <span className="font-bold">{product.deliveryDays} business days</span></p>
          </div>

          {/* Reviews */}
          {product.reviews_data && product.reviews_data.length > 0 && (
            <div className="bg-white rounded-lg p-8 shadow-lg border border-purple-100">
              <h2 className="text-2xl font-bold text-gray-900 mb-6" style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700 }}>Customer Reviews</h2>
              <div className="space-y-6">
                {product.reviews_data.map((review, index) => (
                  <motion.div
                    key={index}
                    className="border-b border-gray-200 pb-6 last:border-b-0"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-white font-bold">
                        {review.author.charAt(0)}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-2">
                          <h4 className="font-semibold text-gray-900">{review.author}</h4>
                          <span className="text-sm text-gray-600">{review.date}</span>
                        </div>
                        <div className="flex gap-1 mb-2">
                          {[...Array(5)].map((_, i) => (
                            <Star
                              key={i}
                              size={16}
                              className={i < review.rating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}
                            />
                          ))}
                        </div>
                        <p className="text-gray-700">{review.text}</p>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          )}
        </motion.div>
      </div>
    </motion.div>
  );
};
