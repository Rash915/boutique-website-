import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Sparkles, Heart, Award, Users, ArrowLeft } from 'lucide-react';

export const AboutPage: React.FC = () => {
  const navigate = useNavigate();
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

  const values = [
    {
      icon: Sparkles,
      title: 'Excellence',
      description: 'We believe in craftsmanship and quality in every piece we create.'
    },
    {
      icon: Heart,
      title: 'Passion',
      description: 'Our passion for traditional South Indian fashion drives everything we do.'
    },
    {
      icon: Award,
      title: 'Heritage',
      description: 'Celebrating and preserving the rich heritage of South Indian textiles.'
    },
    {
      icon: Users,
      title: 'Community',
      description: 'Building a community of fashion lovers who appreciate authentic traditions.'
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Back Button */}
      <button
        onClick={() => navigate('/')}
        className="fixed top-28 left-4 z-40 flex items-center gap-2 px-4 py-2 rounded-full bg-white/80 backdrop-blur-md border border-gray-200 hover:bg-white/95 hover:shadow-lg transition-all duration-300"
      >
        <ArrowLeft size={20} className="text-gray-700" />
        <span className="text-sm font-medium text-gray-700">Back</span>
      </button>
      <motion.div 
        className="pt-32 pb-20"
        initial="initial"
        animate="animate"
        variants={containerVariants}
      >
        {/* Hero Section */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-20">
          <motion.div variants={itemVariants} className="text-center mb-12">
            <h1 
              className="text-5xl md:text-6xl font-bold text-gray-900 mb-6"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              About Butterflies Boutique
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Celebrating the timeless elegance of South Indian traditional fashion with modern sensibilities.
            </p>
          </motion.div>
        </div>

        {/* Our Story Section */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-20">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <motion.div variants={itemVariants}>
              <h2 
                className="text-4xl font-bold text-gray-900 mb-6"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                Our Story
              </h2>
              <p className="text-lg text-gray-700 mb-4">
                Butterflies Boutique was born from a vision to bring authentic South Indian traditional wear to everyone. We believe that every woman deserves to feel beautiful and confident in her traditional attire.
              </p>
              <p className="text-lg text-gray-700 mb-4">
                Our collection features carefully curated sarees, lehengas, kurtis, and embroidered blouses that celebrate the rich heritage of South Indian textiles. Each piece is a testament to the skill of our artisans and the beauty of traditional craftsmanship.
              </p>
              <p className="text-lg text-gray-700">
                Whether you're looking for everyday elegance or bridal grandeur, Butterflies Boutique has something special for every occasion.
              </p>
            </motion.div>
            
            <motion.div 
              variants={itemVariants}
              className="relative"
            >
              <div className="rounded-2xl h-96 overflow-hidden shadow-lg">
                <img 
                  src="https://www.gillkart.com/cdn/shop/files/6id2f_512.webp?v=1730614066" 
                  alt="Festive Lehenga - Celebrating Traditions" 
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent flex items-end justify-center pb-6">
                  <p className="text-white text-lg font-semibold">Celebrating Traditions</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Values Section */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-20">
          <motion.div variants={itemVariants} className="text-center mb-16">
            <h2 
              className="text-4xl font-bold text-gray-900"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              Our Values
            </h2>
          </motion.div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => {
              const Icon = value.icon;
              return (
                <motion.div
                  key={index}
                  variants={itemVariants}
                  className="bg-gradient-to-br from-purple-50 to-pink-50 p-8 rounded-xl hover:shadow-lg transition-shadow"
                >
                  <Icon className="text-purple-600 mb-4" size={40} />
                  <h3 className="text-xl font-bold text-gray-900 mb-3">
                    {value.title}
                  </h3>
                  <p className="text-gray-600">
                    {value.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Mission Section */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-20">
          <div className="bg-gradient-to-r from-purple-600 to-pink-600 rounded-2xl p-12 text-center text-white">
            <motion.div variants={itemVariants}>
              <h2 
                className="text-4xl font-bold mb-6"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                Our Mission
              </h2>
              <p className="text-xl max-w-3xl mx-auto opacity-95">
                To empower women through fashion by offering exquisite South Indian traditional wear that celebrates heritage, craftsmanship, and timeless elegance.
              </p>
            </motion.div>
          </div>
        </div>

        {/* Why Choose Us */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div variants={itemVariants} className="text-center mb-12">
            <h2 
              className="text-4xl font-bold text-gray-900"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              Why Choose Us
            </h2>
          </motion.div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <motion.div variants={itemVariants} className="p-8">
              <h3 className="text-2xl font-bold text-purple-600 mb-4">Authentic Quality</h3>
              <p className="text-gray-700">
                Every piece is carefully selected for quality, authenticity, and craftsmanship.
              </p>
            </motion.div>
            
            <motion.div variants={itemVariants} className="p-8">
              <h3 className="text-2xl font-bold text-purple-600 mb-4">Expert Curation</h3>
              <p className="text-gray-700">
                Our team of fashion experts curates collections that combine tradition with contemporary style.
              </p>
            </motion.div>
            
            <motion.div variants={itemVariants} className="p-8">
              <h3 className="text-2xl font-bold text-purple-600 mb-4">Customer First</h3>
              <p className="text-gray-700">
                Your satisfaction is our priority. We offer personalized assistance and exceptional service.
              </p>
            </motion.div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};
