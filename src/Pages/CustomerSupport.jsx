import React from 'react';

const CustomerSupport = () => (
  <div className="min-h-screen bg-white py-20">
    <div className="max-w-2xl mx-auto px-6">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-gray-900 mb-6">Customer Support</h1>
        <p className="text-xl text-gray-600">We're here to help! Reach out to us with any questions or concerns.</p>
      </div>
      <div className="mb-8">
        <h2 className="text-2xl font-semibold mb-2">Contact Information</h2>
        <ul className="text-gray-700 mb-4">
          <li>Email: <a href="mailto:support@shop.co" className="text-blue-600">support@shop.co</a></li>
          <li>Phone: <a href="tel:1-800-SHOP-CO" className="text-blue-600">1-800-SHOP-CO</a></li>
        </ul>
        <p className="text-gray-600">Support Hours: 24/7</p>
      </div>
      <div className="bg-gray-50 rounded-lg p-6">
        <h2 className="text-xl font-semibold mb-4">Contact Form</h2>
        <form className="space-y-4">
          <input type="text" placeholder="Your Name" className="w-full px-4 py-2 border rounded" required />
          <input type="email" placeholder="Your Email" className="w-full px-4 py-2 border rounded" required />
          <textarea placeholder="How can we help you?" className="w-full px-4 py-2 border rounded" rows={4} required />
          <button type="submit" className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700">Send Message</button>
        </form>
      </div>
    </div>
  </div>
);

export default CustomerSupport; 