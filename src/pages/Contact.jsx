import React from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin } from 'lucide-react';

const Contact = () => {
  return (
    <div className="min-h-screen bg-gray-900 py-16">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Contact Us
          </h1>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Have questions or need help? Reach out to our team and we’ll get back to you as soon as possible.
          </p>
        </motion.div>

        <div className="bg-gray-800 rounded-xl shadow-lg p-8">
          <div className="mb-6">
            <div className="flex items-center mb-2">
              <Mail size={20} className="text-blue-400 mr-3" />
              <span className="text-gray-300">info@propertyvalue.com</span>
            </div>
            <div className="flex items-center mb-2">
              <Phone size={20} className="text-green-400 mr-3" />
              <span className="text-gray-300">+91 9876543210</span>
            </div>
            <div className="flex items-center">
              <MapPin size={20} className="text-purple-400 mr-3" />
              <span className="text-gray-300">India</span>
            </div>
          </div>
          <div className="border-t border-gray-700 pt-6 mt-6">
            <h2 className="text-2xl font-bold text-white mb-2">Send us a message</h2>
            <form className="space-y-4">
              <input
                type="text"
                placeholder="Your Name"
                className="w-full px-4 py-3 rounded-lg bg-gray-900 text-white border border-gray-700 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                required
              />
              <input
                type="email"
                placeholder="Your Email"
                className="w-full px-4 py-3 rounded-lg bg-gray-900 text-white border border-gray-700 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                required
              />
              <textarea
                placeholder="Your Message"
                className="w-full px-4 py-3 rounded-lg bg-gray-900 text-white border border-gray-700 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                rows={5}
                required
              ></textarea>
              <button
                type="submit"
                className="w-full bg-gradient-to-r from-blue-600 to-green-600 text-white py-3 px-4 rounded-lg font-semibold hover:from-blue-700 hover:to-green-700 transition-all duration-300"
              >
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
