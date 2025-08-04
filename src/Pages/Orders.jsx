import React from 'react';

const orders = [
  { number: '1001', date: '2024-05-01', status: 'Delivered', total: '$120.00' },
  { number: '1002', date: '2024-05-10', status: 'Shipped', total: '$80.00' },
  { number: '1003', date: '2024-05-15', status: 'Processing', total: '$45.00' },
];

const Orders = () => (
  <div className="min-h-screen bg-white py-20">
    <div className="max-w-3xl mx-auto px-6">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-gray-900 mb-6">Your Orders</h1>
        <p className="text-xl text-gray-600">View your recent orders and track their status.</p>
      </div>
      <div className="bg-gray-50 rounded-lg p-6">
        <table className="w-full text-left">
          <thead>
            <tr>
              <th className="py-2 px-4">Order #</th>
              <th className="py-2 px-4">Date</th>
              <th className="py-2 px-4">Status</th>
              <th className="py-2 px-4">Total</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((order, idx) => (
              <tr key={idx} className="border-t">
                <td className="py-2 px-4">{order.number}</td>
                <td className="py-2 px-4">{order.date}</td>
                <td className="py-2 px-4">{order.status}</td>
                <td className="py-2 px-4">{order.total}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  </div>
);

export default Orders; 