import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle, Package } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export const OrderSuccessPage: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-purple-50">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <motion.div 
          className="bg-white rounded-lg shadow-lg p-12 text-center space-y-6"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: 'spring' }}
          >
            <CheckCircle size={80} className="mx-auto text-green-500" />
          </motion.div>
          
          <h1 className="text-4xl font-bold text-gray-900">Order Placed Successfully!</h1>
          <p className="text-gray-600 text-lg">Your order has been confirmed and will be processed soon.</p>
          
          <div className="bg-gray-50 rounded-lg p-6 space-y-4">
            <div>
              <p className="text-sm text-gray-600">Order Number</p>
              <p className="text-2xl font-bold text-purple-600">#ORD123456</p>
            </div>
            <div>
              <p className="text-sm text-gray-600">Estimated Delivery</p>
              <p className="text-lg font-semibold text-gray-900">5-7 Business Days</p>
            </div>
          </div>

          <div className="flex gap-4 justify-center pt-4">
            <motion.button
              onClick={() => navigate('/')}
              className="px-8 py-3 bg-purple-600 text-white rounded-lg font-semibold hover:bg-purple-700 transition-colors"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Continue Shopping
            </motion.button>
            <motion.button
              onClick={() => navigate('/order-tracking/ORD123456')}
              className="px-8 py-3 border-2 border-purple-600 text-purple-600 rounded-lg font-semibold hover:bg-purple-50 transition-colors"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Track Order
            </motion.button>
          </div>
        </motion.div>
      </div>
    </div>
  );
};
