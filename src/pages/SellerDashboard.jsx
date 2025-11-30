import React from 'react';

const SellerDashboard = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-900 text-white">
      <div className="max-w-2xl w-full p-8 bg-gray-800 rounded-xl shadow-lg">
        <h1 className="text-3xl font-bold mb-6">Seller Dashboard</h1>
        <p className="text-lg text-gray-300 mb-4">
          Welcome, Seller! Here you can manage your listings, view inquiries, and track your performance.
        </p>
        {/* Add seller controls and analytics here */}
      </div>
    </div>
  );
};

export default SellerDashboard;
