import React from 'react';

const AdminDashboard = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-900 text-white">
      <div className="max-w-2xl w-full p-8 bg-gray-800 rounded-xl shadow-lg">
        <h1 className="text-3xl font-bold mb-6">Admin Dashboard</h1>
        <p className="text-lg text-gray-300 mb-4">
          Welcome, Admin! Here you can manage users, view analytics, and oversee property enhancement suggestions.
        </p>
        {/* Add admin controls and analytics here */}
      </div>
    </div>
  );
};

export default AdminDashboard;
