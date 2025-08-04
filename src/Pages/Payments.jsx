import React from 'react';

const paymentMethods = [
  { type: 'Visa', last4: '1234', expiry: '12/26' },
  { type: 'MasterCard', last4: '5678', expiry: '09/25' },
];

const Payments = () => (
  <div className="min-h-screen bg-white py-20">
    <div className="max-w-2xl mx-auto px-6">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-gray-900 mb-6">Payment Methods</h1>
        <p className="text-xl text-gray-600">Manage your saved payment methods for faster checkout.</p>
      </div>
      <div className="bg-gray-50 rounded-lg p-6 mb-8">
        <h2 className="text-2xl font-semibold mb-2">Saved Payment Methods</h2>
        <ul className="text-gray-700 mb-4">
          {paymentMethods.map((method, idx) => (
            <li key={idx} className="mb-2">{method.type} ending in {method.last4} (Exp: {method.expiry})</li>
          ))}
        </ul>
        <button className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700">Add New Payment Method</button>
      </div>
    </div>
  </div>
);

export default Payments; 