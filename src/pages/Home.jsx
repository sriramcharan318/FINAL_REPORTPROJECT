import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-blue-900 via-gray-900 to-green-900">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-center"
      >
        <h1 className="text-5xl md:text-6xl font-bold text-white mb-6 drop-shadow-lg">
          Welcome to PropertyValue+
        </h1>
        <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
          Discover smart, affordable ways to enhance your home and boost its value. Explore recommendations, connect with trusted sellers, and get inspired to transform your property.
        </p>
        <div className="flex flex-col md:flex-row gap-6 justify-center">
          <Link
            to="/recommendations"
            className="bg-gradient-to-r from-blue-600 to-green-600 text-white px-8 py-4 rounded-lg font-semibold text-lg shadow-lg hover:from-blue-700 hover:to-green-700 transition-all duration-300"
          >
            Get Recommendations
          </Link>
          <Link
            to="/suggestions"
            className="bg-gray-800 text-white px-8 py-4 rounded-lg font-semibold text-lg shadow-lg hover:bg-gray-700 transition-all duration-300"
          >
            Suggest an Idea
          </Link>
        </div>
      </motion.div>
    </div>
  );
};

export default Home;
