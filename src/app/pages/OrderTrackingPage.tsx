import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Package, CheckCircle, Truck, Home, ArrowLeft } from 'lucide-react';

export const OrderTrackingPage: React.FC = () => {
  const navigate = useNavigate();
  const steps = [
    { label: 'Order Placed', icon: Package, completed: true },
    { label: 'Confirmed', icon: CheckCircle, completed: true },
    { label: 'Packed', icon: Package, completed: true },
    { label: 'Shipped', icon: Truck, completed: true },
    { label: 'Out for Delivery', icon: Truck, completed: false },
    { label: 'Delivered', icon: Home, completed: false }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-purple-50">
      {/* Back Button */}
      <button
        onClick={() => navigate('/')}
        className="fixed top-28 left-4 z-40 flex items-center gap-2 px-4 py-2 rounded-full bg-white/80 backdrop-blur-md border border-gray-200 hover:bg-white/95 hover:shadow-lg transition-all duration-300"
      >
        <ArrowLeft size={20} className="text-gray-700" />
        <span className="text-sm font-medium text-gray-700">Back to Home</span>
      </button>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <motion.div 
          className="bg-white rounded-lg shadow-lg p-8 space-y-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="text-center mb-12">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Order Tracking</h1>
            <p className="text-gray-600">Order #ORD123456</p>
          </div>

          {/* Timeline */}
          <div className="space-y-8">
            {steps.map((step, index) => {
              const Icon = step.icon;
              return (
                <motion.div 
                  key={index}
                  className="flex gap-6"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  {/* Circle */}
                  <div className="flex flex-col items-center">
                    <motion.div
                      className={`w-12 h-12 rounded-full flex items-center justify-center mb-4 ${
                        step.completed
                          ? 'bg-green-500 text-white'
                          : 'bg-gray-300 text-gray-600'
                      }`}
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ delay: index * 0.1 + 0.2 }}
                    >
                      <Icon size={24} />
                    </motion.div>
                    {index < steps.length - 1 && (
                      <div className={`h-16 w-1 ${step.completed ? 'bg-green-500' : 'bg-gray-300'}`}></div>
                    )}
                  </div>

                  {/* Content */}
                  <div className="pt-2 pb-8">
                    <h3 className="font-bold text-gray-900 text-lg">{step.label}</h3>
                    <p className="text-gray-600 text-sm">
                      {step.completed ? 'Completed' : 'In progress'}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Delivery Information */}
          <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg p-6 border border-purple-200">
            <h3 className="font-bold text-gray-900 mb-4">Estimated Delivery</h3>
            <p className="text-2xl font-bold text-purple-600 mb-2">Tomorrow, 2-6 PM</p>
            <p className="text-gray-600">Your package is on the way to your delivery address.</p>
          </div>
        </motion.div>
      </div>
    </div>
  );
};
