import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Send, CheckCircle, ArrowLeft } from 'lucide-react';

export const ContactPage: React.FC = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);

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

  const contactInfo = [
    {
      icon: Mail,
      title: 'Email',
      value: 'hello@butterfliesboutique.com',
      description: 'We respond within 24 hours'
    },
    {
      icon: Phone,
      title: 'Phone',
      value: '+91 (555) 123-4567',
      description: 'Monday - Saturday, 10am - 6pm IST'
    },
    {
      icon: MapPin,
      title: 'Address',
      value: 'Bangalore, India',
      description: 'Visit our boutique by appointment'
    }
  ];

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate form submission
    setSubmitted(true);
    setTimeout(() => {
      setFormData({ name: '', email: '', subject: '', message: '' });
      setSubmitted(false);
    }, 3000);
  };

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
              Get in Touch
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Have questions? We'd love to hear from you. Send us a message and we'll respond as soon as possible.
            </p>
          </motion.div>
        </div>

        {/* Contact Info Cards */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-20">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {contactInfo.map((info, index) => {
              const Icon = info.icon;
              return (
                <motion.div
                  key={index}
                  variants={itemVariants}
                  className="bg-gradient-to-br from-purple-50 to-pink-50 p-8 rounded-xl hover:shadow-lg transition-shadow text-center"
                >
                  <Icon className="text-purple-600 mx-auto mb-4" size={40} />
                  <h3 className="text-xl font-bold text-gray-900 mb-2">
                    {info.title}
                  </h3>
                  <p className="text-purple-600 font-semibold mb-2">
                    {info.value}
                  </p>
                  <p className="text-gray-600 text-sm">
                    {info.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Contact Form */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <motion.div variants={itemVariants} className="space-y-6">
              <div>
                <h2 
                  className="text-4xl font-bold text-gray-900 mb-6"
                  style={{ fontFamily: "'Playfair Display', serif" }}
                >
                  Send us a Message
                </h2>
                <p className="text-lg text-gray-600">
                  Fill out the form and our team will get back to you shortly. We're here to help with any questions about our products or services.
                </p>
              </div>

              <div className="space-y-4 pt-6">
                <div className="flex items-start gap-4">
                  <CheckCircle className="text-green-500 mt-1" size={24} />
                  <div>
                    <h4 className="font-semibold text-gray-900">Quick Response</h4>
                    <p className="text-gray-600">We reply to all inquiries within 24 hours</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <CheckCircle className="text-green-500 mt-1" size={24} />
                  <div>
                    <h4 className="font-semibold text-gray-900">Expert Help</h4>
                    <p className="text-gray-600">Our fashion experts are here to assist you</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <CheckCircle className="text-green-500 mt-1" size={24} />
                  <div>
                    <h4 className="font-semibold text-gray-900">Personalized Support</h4>
                    <p className="text-gray-600">Custom design consultations available</p>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div variants={itemVariants}>
              <form onSubmit={handleSubmit} className="space-y-6 bg-gradient-to-br from-purple-50 to-pink-50 p-8 rounded-xl">
                <div>
                  <label className="block text-sm font-semibold text-gray-900 mb-2">
                    Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-600"
                    placeholder="Your name"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-900 mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-600"
                    placeholder="your@email.com"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-900 mb-2">
                    Subject
                  </label>
                  <input
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-600"
                    placeholder="How can we help?"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-900 mb-2">
                    Message
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={5}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-600 resize-none"
                    placeholder="Tell us more..."
                  />
                </div>

                {submitted ? (
                  <motion.div
                    className="bg-green-100 border border-green-500 text-green-700 p-4 rounded-lg flex items-center gap-2"
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                  >
                    <CheckCircle size={20} />
                    <span>Thank you! We'll be in touch soon.</span>
                  </motion.div>
                ) : (
                  <motion.button
                    type="submit"
                    className="w-full bg-gradient-to-r from-purple-600 to-pink-600 text-white font-semibold py-3 rounded-lg hover:shadow-lg transition-shadow flex items-center justify-center gap-2"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <Send size={20} />
                    Send Message
                  </motion.button>
                )}
              </form>
            </motion.div>
          </div>
        </div>

        {/* FAQ Section */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-20">
          <motion.div variants={itemVariants} className="text-center mb-12">
            <h2 
              className="text-4xl font-bold text-gray-900"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              Frequently Asked Questions
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <motion.div variants={itemVariants} className="p-6 border border-gray-200 rounded-lg">
              <h3 className="text-xl font-bold text-gray-900 mb-3">Do you offer custom designs?</h3>
              <p className="text-gray-600">
                Yes! We offer personalized custom design services. Visit our Custom Designs page or contact us for more details.
              </p>
            </motion.div>

            <motion.div variants={itemVariants} className="p-6 border border-gray-200 rounded-lg">
              <h3 className="text-xl font-bold text-gray-900 mb-3">What's your return policy?</h3>
              <p className="text-gray-600">
                We offer hassle-free returns within 30 days of purchase. Items must be in original condition with tags attached.
              </p>
            </motion.div>

            <motion.div variants={itemVariants} className="p-6 border border-gray-200 rounded-lg">
              <h3 className="text-xl font-bold text-gray-900 mb-3">How long does shipping take?</h3>
              <p className="text-gray-600">
                Standard delivery takes 5-7 business days. Express delivery options are available for urgent orders.
              </p>
            </motion.div>

            <motion.div variants={itemVariants} className="p-6 border border-gray-200 rounded-lg">
              <h3 className="text-xl font-bold text-gray-900 mb-3">Do you ship internationally?</h3>
              <p className="text-gray-600">
                Currently, we ship within India. International shipping options are coming soon. Contact us to express your interest.
              </p>
            </motion.div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};
