import React from 'react';
import recommendationsData from '../data/recommendations.json';

const Recommendations = () => {
  return (
    <div className="min-h-screen bg-gray-900 py-16">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-bold text-white mb-8 text-center">Property Enhancement Recommendations</h1>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {recommendationsData.map((rec, idx) => (
            <div
              key={idx}
              className="bg-gray-800 rounded-xl shadow-lg p-6 flex flex-col hover:shadow-xl transition-all duration-300"
            >
              <h2 className="text-2xl font-semibold text-blue-400 mb-2">{rec.title}</h2>
              <p className="text-gray-300 mb-4">{rec.description}</p>
              <div className="flex-1" />
              <div className="text-sm text-gray-400 mt-4">Estimated Cost: <span className="text-green-400 font-semibold">₹{rec.estimatedCost}</span></div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Recommendations;
