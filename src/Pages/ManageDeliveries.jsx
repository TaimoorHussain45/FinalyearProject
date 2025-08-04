import React from 'react';

const addresses = [
  { label: 'Home', address: '123 Main St, Springfield, USA' },
  { label: 'Work', address: '456 Office Rd, Springfield, USA' },
];

const ManageDeliveries = () => (
  <div className="min-h-screen bg-white py-20">
    <div className="max-w-2xl mx-auto px-6">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-gray-900 mb-6">Manage Deliveries</h1>
        <p className="text-xl text-gray-600">View and manage your delivery addresses for faster checkout.</p>
      </div>
      <div className="bg-gray-50 rounded-lg p-6 mb-8">
        <h2 className="text-2xl font-semibold mb-2">Saved Addresses</h2>
        <ul className="text-gray-700 mb-4">
          {addresses.map((addr, idx) => (
            <li key={idx} className="mb-2">{addr.label}: {addr.address}</li>
          ))}
        </ul>
        <button className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700">Add New Address</button>
      </div>
    </div>
  </div>
);

export default ManageDeliveries; 