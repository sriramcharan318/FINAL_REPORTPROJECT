import React from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin } from 'lucide-react';
const Footer: React.FC = () => {
  return (
    <motion.footer
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="bg-gray-900 text-white py-8"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-lg font-bold mb-4 text-blue-400">PropertyValue+</h3>
            <p className="text-gray-300">
              Adding value to Indian middle-class residential properties through
              affordable and effective enhancement solutions.
            </p>
          </div>

          <div>
            <h3 className="text-lg font-bold mb-4 text-green-400">Quick Links</h3>
            <div className="space-y-2">
              <a href="https://www.livspace.com" target="_blank" rel="noopener noreferrer" className="text-gray-300 hover:text-white block">Livspace</a>
              <a href="https://www.archivinci.com" target="_blank" rel="noopener noreferrer" className="text-gray-300 hover:text-white block">www.archivinci.com</a>
              <a href="https://www.asianpaints.com" target="_blank" rel="noopener noreferrer" className="text-gray-300 hover:text-white block">www.asianpaints.com</a>
              <a href="https://www.kajariaceramics.com" target="_blank" rel="noopener noreferrer" className="text-gray-300 hover:text-white block">www.kajariaceramics.com</a>
              {/* Replay removed */}
            </div>
          </div>

          <div>
            <h3 className="text-lg font-bold mb-4 text-green-400">Contact Info</h3>
            <div className="space-y-2">
              <div className="flex items-center space-x-2">
                <Mail size={16} className="text-blue-400" />
                <span className="text-gray-300">info@propertyvalue.com</span>
              </div>
              <div className="flex items-center space-x-2">
                <Phone size={16} className="text-blue-400" />
                <span className="text-gray-300">+91 9876543210</span>
              </div>
              <div className="flex items-center space-x-2">
                <MapPin size={16} className="text-blue-400" />
                <span className="text-gray-300">India</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-8 pt-4 text-center">
          <p className="text-gray-400">
            © 2025 PropertyValue+. All rights reserved. | Mentor: Dr. M. Bhaskar
          </p>
        </div>
      </div>
    </motion.footer>
  );
};

export default Footer;