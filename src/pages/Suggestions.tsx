import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle, ArrowLeft, ArrowRight } from 'lucide-react';
import recommendationsData from '../data/recommendations.json';

interface FormData {
  location: string;
  propertyType: string;
  budgetRange: string;
}

const Suggestions: React.FC = () => {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState<FormData>({
    location: '',
    propertyType: '',
    budgetRange: ''
  });
  const [suggestions, setSuggestions] = useState<any[]>([]);
  const [showResults, setShowResults] = useState(false);

  const propertyTypes = [
    'Apartment',
    'Independent House',
    'Villa',
    'Others'
  ];

  const budgetRanges = [
    'Under ₹2 Lakhs',
    '₹2 - ₹5 Lakhs',
    '₹5 - ₹10 Lakhs',
    '₹10+ Lakhs'
  ];

  const handleInputChange = (field: keyof FormData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const getSuggestions = () => {
    // Generate dummy suggestions based on budget
    let filteredSuggestions: any[] = [];
    
    switch (formData.budgetRange) {
      case 'Under ₹2 Lakhs':
        filteredSuggestions = recommendationsData.filter(item => 
          ['Smart Lighting', 'Fresh Paint', 'Balcony Garden'].includes(item.title)
        );
        break;
      case '₹2 - ₹5 Lakhs':
        filteredSuggestions = recommendationsData.filter(item => 
          ['Smart Lighting', 'Fresh Paint', 'Balcony Garden', 'Security System', 'Floor Tiles Upgrade'].includes(item.title)
        );
        break;
      case '₹5 - ₹10 Lakhs':
        filteredSuggestions = recommendationsData.filter(item => 
          ['Modular Kitchen', 'Solar Panels', 'Bathroom Renovation', 'Floor Tiles Upgrade'].includes(item.title)
        );
        break;
      default:
        filteredSuggestions = recommendationsData;
    }
    
    setSuggestions(filteredSuggestions);
    setShowResults(true);
  };

  const nextStep = () => {
    if (currentStep < 3) {
      setCurrentStep(currentStep + 1);
    } else {
      getSuggestions();
    }
  };

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const canProceed = () => {
    switch (currentStep) {
      case 1: return formData.location.trim() !== '';
      case 2: return formData.propertyType !== '';
      case 3: return formData.budgetRange !== '';
      default: return false;
    }
  };

  if (showResults) {
    return (
      <div className="min-h-screen bg-gray-50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-12"
          >
            <div className="flex items-center justify-center mb-4">
              <CheckCircle size={48} className="text-green-600" />
            </div>
            <h1 className="text-4xl font-bold text-gray-900 mb-4">
              Your Personalized Recommendations
            </h1>
            <p className="text-xl text-gray-600">
              Based on your {formData.propertyType.toLowerCase()} in {formData.location} with a budget of {formData.budgetRange}
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            {suggestions.map((suggestion, index) => (
              <motion.div
                key={suggestion.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300"
              >
                <img
                  src={suggestion.image}
                  alt={suggestion.title}
                  className="w-full h-48 object-cover"
                />
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-3">
                    {suggestion.title}
                  </h3>
                  <p className="text-gray-600 mb-4">
                    {suggestion.description}
                  </p>
                  <div className="bg-green-50 border border-green-200 rounded-lg p-3">
                    <span className="text-green-800 font-semibold">
                      {suggestion.cost}
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="text-center">
            <button
              onClick={() => {
                setShowResults(false);
                setCurrentStep(1);
                setFormData({ location: '', propertyType: '', budgetRange: '' });
              }}
              className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-full font-semibold transition-all duration-300"
            >
              Get New Recommendations
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-green-50 py-16">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Get Personalized Recommendations
          </h1>
          <p className="text-xl text-gray-600">
            Tell us about your property and we'll suggest the best improvements for you.
          </p>
        </motion.div>

        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-gray-700">Step {currentStep} of 3</span>
            <span className="text-sm text-gray-500">{Math.round((currentStep / 3) * 100)}%</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <motion.div
              initial={{ width: '33%' }}
              animate={{ width: `${(currentStep / 3) * 100}%` }}
              className="bg-gradient-to-r from-blue-600 to-green-600 h-2 rounded-full"
              transition={{ duration: 0.3 }}
            ></motion.div>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, x: 100 }}
          animate={{ opacity: 1, x: 0 }}
          className="bg-white rounded-xl shadow-lg p-8"
        >
          <AnimatePresence mode="wait">
            {currentStep === 1 && (
              <motion.div
                key="step1"
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                className="space-y-6"
              >
                <h2 className="text-2xl font-bold text-gray-900">Where is your property located?</h2>
                <input
                  type="text"
                  value={formData.location}
                  onChange={(e) => handleInputChange('location', e.target.value)}
                  placeholder="Enter city, state (e.g., Mumbai, Maharashtra)"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-lg"
                />
              </motion.div>
            )}

            {currentStep === 2 && (
              <motion.div
                key="step2"
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                className="space-y-6"
              >
                <h2 className="text-2xl font-bold text-gray-900">What type of property do you have?</h2>
                <div className="grid grid-cols-2 gap-4">
                  {propertyTypes.map((type) => (
                    <motion.button
                      key={type}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => handleInputChange('propertyType', type)}
                      className={`p-4 rounded-lg border-2 text-left transition-all duration-300 ${
                        formData.propertyType === type
                          ? 'border-blue-500 bg-blue-50 text-blue-700'
                          : 'border-gray-300 hover:border-blue-300'
                      }`}
                    >
                      {type}
                    </motion.button>
                  ))}
                </div>
              </motion.div>
            )}

            {currentStep === 3 && (
              <motion.div
                key="step3"
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                className="space-y-6"
              >
                <h2 className="text-2xl font-bold text-gray-900">What's your budget range?</h2>
                <div className="space-y-3">
                  {budgetRanges.map((range) => (
                    <motion.button
                      key={range}
                      whileHover={{ scale: 1.01 }}
                      whileTap={{ scale: 0.99 }}
                      onClick={() => handleInputChange('budgetRange', range)}
                      className={`w-full p-4 rounded-lg border-2 text-left transition-all duration-300 ${
                        formData.budgetRange === range
                          ? 'border-green-500 bg-green-50 text-green-700'
                          : 'border-gray-300 hover:border-green-300'
                      }`}
                    >
                      {range}
                    </motion.button>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <div className="flex justify-between mt-8">
            <button
              onClick={prevStep}
              disabled={currentStep === 1}
              className={`flex items-center space-x-2 px-6 py-3 rounded-lg transition-all duration-300 ${
                currentStep === 1
                  ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
            >
              <ArrowLeft size={20} />
              <span>Previous</span>
            </button>

            <motion.button
              whileHover={canProceed() ? { scale: 1.05 } : {}}
              whileTap={canProceed() ? { scale: 0.95 } : {}}
              onClick={nextStep}
              disabled={!canProceed()}
              className={`flex items-center space-x-2 px-6 py-3 rounded-lg font-semibold transition-all duration-300 ${
                canProceed()
                  ? 'bg-gradient-to-r from-blue-600 to-green-600 text-white hover:from-blue-700 hover:to-green-700'
                  : 'bg-gray-100 text-gray-400 cursor-not-allowed'
              }`}
            >
              <span>{currentStep === 3 ? 'Get Recommendations' : 'Next'}</span>
              <ArrowRight size={20} />
            </motion.button>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Suggestions;