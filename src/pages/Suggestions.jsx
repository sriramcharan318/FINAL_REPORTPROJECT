import React, { useState } from 'react';

const Suggestions = () => {
  const [suggestion, setSuggestion] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (suggestion.trim()) {
      setSubmitted(true);
      setSuggestion('');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-900">
      <div className="max-w-lg w-full bg-gray-800 rounded-xl shadow-lg p-8">
        <h1 className="text-3xl font-bold text-white mb-6 text-center">Suggest an Enhancement</h1>
        {submitted ? (
          <div className="text-green-400 text-center text-lg mb-4">Thank you for your suggestion!</div>
        ) : null}
        <form onSubmit={handleSubmit} className="space-y-6">
          <textarea
            value={suggestion}
            onChange={(e) => setSuggestion(e.target.value)}
            placeholder="Describe your enhancement idea..."
            className="w-full px-4 py-3 rounded-lg bg-gray-900 text-white border border-gray-700 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            rows={5}
            required
          ></textarea>
          <button
            type="submit"
            className="w-full bg-gradient-to-r from-blue-600 to-green-600 text-white py-3 px-4 rounded-lg font-semibold hover:from-blue-700 hover:to-green-700 transition-all duration-300"
          >
            Submit Suggestion
          </button>
        </form>
      </div>
    </div>
  );
};

export default Suggestions;
