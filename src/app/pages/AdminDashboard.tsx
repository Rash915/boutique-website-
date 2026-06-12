import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Package, Users, ShoppingCart, TrendingUp, Plus, Edit2, Trash2 } from 'lucide-react';

export const AdminDashboard: React.FC = () => {
  const [activeTab, setActiveTab] = useState('dashboard');

  const tabs = [
    { id: 'dashboard', label: 'Dashboard', icon: TrendingUp },
    { id: 'products', label: 'Products', icon: Package },
    { id: 'orders', label: 'Orders', icon: ShoppingCart },
    { id: 'customers', label: 'Customers', icon: Users }
  ];

  return (
    <div className="min-h-screen bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <motion.h1 
          className="text-4xl font-bold text-white mb-8"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          Admin Dashboard
        </motion.h1>

        {/* Tabs */}
        <div className="flex gap-4 mb-8 overflow-x-auto">
          {tabs.map(tab => {
            const Icon = tab.icon;
            return (
              <motion.button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-6 py-3 rounded-lg font-semibold whitespace-nowrap transition-all ${
                  activeTab === tab.id
                    ? 'bg-purple-600 text-white'
                    : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
                }`}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Icon size={20} />
                {tab.label}
              </motion.button>
            );
          })}
        </div>

        {/* Dashboard Stats */}
        {activeTab === 'dashboard' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8"
          >
            {[
              { label: 'Total Orders', value: '1,234', icon: ShoppingCart },
              { label: 'Total Revenue', value: '₹45,67,890', icon: TrendingUp },
              { label: 'Total Customers', value: '892', icon: Users },
              { label: 'Total Products', value: '156', icon: Package }
            ].map((stat, index) => {
              const Icon = stat.icon;
              return (
                <motion.div
                  key={index}
                  className="bg-gray-800 rounded-lg p-6 border border-gray-700"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-gray-400 text-sm font-medium">{stat.label}</p>
                      <p className="text-3xl font-bold text-white mt-2">{stat.value}</p>
                    </div>
                    <Icon className="text-purple-500" size={32} />
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        )}

        {/* Products Management */}
        {activeTab === 'products' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="bg-gray-800 rounded-lg border border-gray-700 overflow-hidden"
          >
            <div className="p-6 border-b border-gray-700 flex justify-between items-center">
              <h2 className="text-xl font-bold text-white">Products</h2>
              <button className="flex items-center gap-2 bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700 transition-colors">
                <Plus size={20} />
                Add Product
              </button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-700">
                  <tr>
                    <th className="px-6 py-3 text-left text-white font-semibold">Product Name</th>
                    <th className="px-6 py-3 text-left text-white font-semibold">Category</th>
                    <th className="px-6 py-3 text-left text-white font-semibold">Price</th>
                    <th className="px-6 py-3 text-left text-white font-semibold">Stock</th>
                    <th className="px-6 py-3 text-left text-white font-semibold">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-700">
                  {[1, 2, 3].map(i => (
                    <tr key={i} className="hover:bg-gray-750 transition-colors">
                      <td className="px-6 py-4 text-gray-300">Sample Product {i}</td>
                      <td className="px-6 py-4 text-gray-300">Sarees</td>
                      <td className="px-6 py-4 text-gray-300">₹5,999</td>
                      <td className="px-6 py-4 text-gray-300">25</td>
                      <td className="px-6 py-4 flex gap-2">
                        <button className="p-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors">
                          <Edit2 size={16} />
                        </button>
                        <button className="p-2 bg-red-600 text-white rounded hover:bg-red-700 transition-colors">
                          <Trash2 size={16} />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </motion.div>
        )}

        {/* Orders Management */}
        {activeTab === 'orders' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="bg-gray-800 rounded-lg border border-gray-700 overflow-hidden"
          >
            <div className="p-6 border-b border-gray-700">
              <h2 className="text-xl font-bold text-white">Recent Orders</h2>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-700">
                  <tr>
                    <th className="px-6 py-3 text-left text-white font-semibold">Order ID</th>
                    <th className="px-6 py-3 text-left text-white font-semibold">Customer</th>
                    <th className="px-6 py-3 text-left text-white font-semibold">Amount</th>
                    <th className="px-6 py-3 text-left text-white font-semibold">Status</th>
                    <th className="px-6 py-3 text-left text-white font-semibold">Date</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-700">
                  {[1, 2, 3].map(i => (
                    <tr key={i} className="hover:bg-gray-750 transition-colors">
                      <td className="px-6 py-4 text-gray-300">#ORD{String(i).padStart(6, '0')}</td>
                      <td className="px-6 py-4 text-gray-300">Customer Name</td>
                      <td className="px-6 py-4 text-gray-300">₹9,999</td>
                      <td className="px-6 py-4">
                        <span className="bg-green-600 text-white px-3 py-1 rounded-full text-sm">Delivered</span>
                      </td>
                      <td className="px-6 py-4 text-gray-300">Jan 15, 2024</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </motion.div>
        )}

        {/* Customers Management */}
        {activeTab === 'customers' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="bg-gray-800 rounded-lg border border-gray-700 overflow-hidden"
          >
            <div className="p-6 border-b border-gray-700">
              <h2 className="text-xl font-bold text-white">Customers</h2>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-700">
                  <tr>
                    <th className="px-6 py-3 text-left text-white font-semibold">Name</th>
                    <th className="px-6 py-3 text-left text-white font-semibold">Email</th>
                    <th className="px-6 py-3 text-left text-white font-semibold">Phone</th>
                    <th className="px-6 py-3 text-left text-white font-semibold">Orders</th>
                    <th className="px-6 py-3 text-left text-white font-semibold">Joined</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-700">
                  {[1, 2, 3].map(i => (
                    <tr key={i} className="hover:bg-gray-750 transition-colors">
                      <td className="px-6 py-4 text-gray-300">Customer {i}</td>
                      <td className="px-6 py-4 text-gray-300">customer{i}@email.com</td>
                      <td className="px-6 py-4 text-gray-300">+91 XXXXX XXXXX</td>
                      <td className="px-6 py-4 text-gray-300">{i * 3}</td>
                      <td className="px-6 py-4 text-gray-300">Dec 2023</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </motion.div>
        )}
      </div>
      <Footer />
    </div>
  );
};
