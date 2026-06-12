import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { User, Package, Heart, MapPin, Lock, LogOut, ArrowLeft } from 'lucide-react';

interface AccountPageProps {
  section?: string;
}

export const AccountPage: React.FC<AccountPageProps> = ({ section = 'profile' }) => {
  const navigate = useNavigate();
  const [activeSection, setActiveSection] = useState(section);

  const sections = [
    { id: 'profile', label: 'Profile', icon: User },
    { id: 'orders', label: 'Orders', icon: Package },
    { id: 'wishlist', label: 'Wishlist', icon: Heart },
    { id: 'addresses', label: 'Addresses', icon: MapPin },
    { id: 'password', label: 'Password', icon: Lock }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-purple-50">
      {/* Back Button */}
      <button
        onClick={() => navigate('/')}
        className="fixed top-28 left-4 z-40 flex items-center gap-2 px-4 py-2 rounded-full bg-white/80 backdrop-blur-md border border-gray-200 hover:bg-white/95 hover:shadow-lg transition-all duration-300"
      >
        <ArrowLeft size={20} className="text-gray-700" />
        <span className="text-sm font-medium text-gray-700">Back</span>
      </button>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <motion.h1 
          className="text-4xl font-bold text-gray-900 mb-12"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          My Account
        </motion.h1>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar */}
          <motion.div 
            className="bg-white rounded-lg shadow-lg overflow-hidden h-fit sticky top-20"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <div className="bg-gradient-to-r from-purple-600 to-pink-600 p-6 text-white">
              <div className="w-16 h-16 rounded-full bg-white text-purple-600 flex items-center justify-center text-2xl font-bold mb-4">
                JD
              </div>
              <p className="text-lg font-semibold">John Doe</p>
              <p className="text-purple-100 text-sm">john@example.com</p>
            </div>
            
            <div className="space-y-2 p-4">
              {sections.map(({ id, label, icon: Icon }) => (
                <motion.button
                  key={id}
                  onClick={() => setActiveSection(id)}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg font-medium transition-all ${
                    activeSection === id
                      ? 'bg-purple-100 text-purple-600'
                      : 'text-gray-700 hover:bg-gray-100'
                  }`}
                  whileHover={{ x: 4 }}
                >
                  <Icon size={20} />
                  {label}
                </motion.button>
              ))}
              <motion.button
                className="w-full flex items-center gap-3 px-4 py-3 rounded-lg font-medium text-red-600 hover:bg-red-50 transition-all"
                whileHover={{ x: 4 }}
              >
                <LogOut size={20} />
                Logout
              </motion.button>
            </div>
          </motion.div>

          {/* Content */}
          <motion.div 
            className="lg:col-span-3"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3 }}
          >
            {/* Profile Section */}
            {activeSection === 'profile' && (
              <motion.div 
                className="bg-white rounded-lg shadow-lg p-8 space-y-6"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
              >
                <h2 className="text-2xl font-bold text-gray-900">Profile Information</h2>
                <form className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <input type="text" placeholder="First Name" defaultValue="John" className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500" />
                    <input type="text" placeholder="Last Name" defaultValue="Doe" className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500" />
                  </div>
                  <input type="email" placeholder="Email" defaultValue="john@example.com" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500" />
                  <input type="tel" placeholder="Phone" defaultValue="+91 XXXXX XXXXX" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500" />
                  <button type="submit" className="bg-purple-600 text-white px-8 py-2 rounded-lg font-semibold hover:bg-purple-700 transition-colors">Save Changes</button>
                </form>
              </motion.div>
            )}

            {/* Orders Section */}
            {activeSection === 'orders' && (
              <motion.div 
                className="bg-white rounded-lg shadow-lg p-8"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
              >
                <h2 className="text-2xl font-bold text-gray-900 mb-6">Order History</h2>
                <div className="text-center py-12">
                  <Package size={64} className="mx-auto text-gray-400 mb-4" />
                  <p className="text-gray-600 text-lg">No orders yet</p>
                </div>
              </motion.div>
            )}

            {/* Wishlist Section */}
            {activeSection === 'wishlist' && (
              <motion.div 
                className="bg-white rounded-lg shadow-lg p-8"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
              >
                <h2 className="text-2xl font-bold text-gray-900 mb-6">Saved Items</h2>
                <div className="text-center py-12">
                  <Heart size={64} className="mx-auto text-gray-400 mb-4" />
                  <p className="text-gray-600 text-lg">No saved items</p>
                </div>
              </motion.div>
            )}

            {/* Addresses Section */}
            {activeSection === 'addresses' && (
              <motion.div 
                className="bg-white rounded-lg shadow-lg p-8"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
              >
                <h2 className="text-2xl font-bold text-gray-900 mb-6">Saved Addresses</h2>
                <div className="text-center py-12">
                  <MapPin size={64} className="mx-auto text-gray-400 mb-4" />
                  <p className="text-gray-600 text-lg">No addresses saved</p>
                </div>
              </motion.div>
            )}

            {/* Password Section */}
            {activeSection === 'password' && (
              <motion.div 
                className="bg-white rounded-lg shadow-lg p-8 space-y-6"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
              >
                <h2 className="text-2xl font-bold text-gray-900">Change Password</h2>
                <form className="space-y-4 max-w-md">
                  <input type="password" placeholder="Current Password" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500" />
                  <input type="password" placeholder="New Password" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500" />
                  <input type="password" placeholder="Confirm New Password" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500" />
                  <button type="submit" className="bg-purple-600 text-white px-8 py-2 rounded-lg font-semibold hover:bg-purple-700 transition-colors">Update Password</button>
                </form>
              </motion.div>
            )}
          </motion.div>
        </div>
      </div>
      <Footer />
    </div>
  );
};
