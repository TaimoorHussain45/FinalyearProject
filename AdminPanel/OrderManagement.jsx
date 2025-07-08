import React, { useState } from "react";
import { Search, Eye } from "lucide-react";

const OrderManagement = () => {
  const [searchTerm, setSearchTerm] = useState("");

  const [orders, setOrders] = useState([
    {
      id: "ORD-001",
      customer: "John Doe",
      email: "john@example.com",
      date: "2024-06-20",
      status: "Delivered",
      total: 539.98,
      items: 2,
    },
    {
      id: "ORD-002",
      customer: "Jane Smith",
      email: "jane@example.com",
      date: "2024-06-18",
      status: "Processing",
      total: 199.99,
      items: 1,
    },
    {
      id: "ORD-003",
      customer: "Bob Johnson",
      email: "bob@example.com",
      date: "2024-06-15",
      status: "Shipped",
      total: 299.99,
      items: 1,
    },
  ]);

  const handleStatusUpdate = (orderId, newStatus) => {
    setOrders(
      orders.map((order) =>
        order.id === orderId ? { ...order, status: newStatus } : order
      )
    );
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "Delivered":
        return "bg-green-100 text-green-800";
      case "Processing":
        return "bg-yellow-100 text-yellow-800";
      case "Shipped":
        return "bg-blue-100 text-blue-800";
      case "Cancelled":
        return "bg-red-100 text-red-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const filteredOrders = orders.filter(
    (order) =>
      order.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      order.customer.toLowerCase().includes(searchTerm.toLowerCase()) ||
      order.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="bg-white rounded-lg shadow">
      <div className="p-5 border-b">
        <h3 className="text-lg font-semibold">Order Management</h3>
      </div>
      <div className="p-5">
        {/* Search */}
        <div className="flex items-center space-x-2 mb-6">
          <Search className="h-4 w-4 text-gray-400" />
          <input
            type="text"
            placeholder="Search orders..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="max-w-sm border rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* Orders Table */}
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b">
                <th className="text-left py-3 text-sm font-medium text-gray-700">
                  Order ID
                </th>
                <th className="text-left py-3 text-sm font-medium text-gray-700">
                  Customer
                </th>
                <th className="text-left py-3 text-sm font-medium text-gray-700">
                  Date
                </th>
                <th className="text-left py-3 text-sm font-medium text-gray-700">
                  Items
                </th>
                <th className="text-left py-3 text-sm font-medium text-gray-700">
                  Total
                </th>
                <th className="text-left py-3 text-sm font-medium text-gray-700">
                  Status
                </th>
                <th className="text-left py-3 text-sm font-medium text-gray-700">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody>
              {filteredOrders.map((order) => (
                <tr key={order.id} className="border-b hover:bg-gray-50">
                  <td className="py-4 text-sm font-medium">{order.id}</td>
                  <td className="py-4">
                    <div>
                      <p className="text-sm font-medium">{order.customer}</p>
                      <p className="text-xs text-gray-600">{order.email}</p>
                    </div>
                  </td>
                  <td className="py-4 text-sm">{order.date}</td>
                  <td className="py-4 text-sm">{order.items}</td>
                  <td className="py-4 text-sm font-semibold">
                    ${order.total.toFixed(2)}
                  </td>
                  <td className="py-4">
                    <span
                      className={`text-xs px-2 py-1 rounded-full ${getStatusColor(order.status)}`}
                    >
                      {order.status}
                    </span>
                  </td>
                  <td className="py-4">
                    <div className="flex space-x-2">
                      <button className="inline-flex items-center justify-center rounded-md border border-gray-300 p-1 text-sm hover:bg-gray-50 focus:outline-none focus:ring-1 focus:ring-blue-500">
                        <Eye className="h-4 w-4" />
                      </button>
                      <select
                        value={order.status}
                        onChange={(e) =>
                          handleStatusUpdate(order.id, e.target.value)
                        }
                        className="text-sm border rounded px-2 py-1 focus:outline-none focus:ring-1 focus:ring-blue-500"
                      >
                        <option value="Processing">Processing</option>
                        <option value="Shipped">Shipped</option>
                        <option value="Delivered">Delivered</option>
                        <option value="Cancelled">Cancelled</option>
                      </select>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
export default OrderManagement;
