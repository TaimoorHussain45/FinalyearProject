import React, { useState, useEffect } from "react";
import { Search, Eye } from "lucide-react";
import axios from "axios";
import { BASE_URL, Routes } from "../src/constant/api";

const OrderManagement = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch all orders from backend
  useEffect(() => {
    const fetchOrders = async () => {
      setLoading(true);
      setError(null);
      try {
        const token = localStorage.getItem("token");
        const res = await axios.get(`${BASE_URL}${Routes.ADMINORDERS}`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        setOrders(res.data.orders || []);
      } catch (err) {
        setError("Failed to fetch orders");
      } finally {
        setLoading(false);
      }
    };
    fetchOrders();
  }, []);

  const handleStatusUpdate = async (orderId, newStatus) => {
    try {
      const token = localStorage.getItem("token");
      await axios.put(
        `${BASE_URL}${Routes.ADMINORDERSTATUS}/${orderId}/status`,
        { status: newStatus },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setOrders((prev) =>
        prev.map((order) =>
          order._id === orderId ? { ...order, status: newStatus } : order
        )
      );
    } catch (err) {
      setError("Failed to update order status");
    }
  };

  const getStatusColor = (status) => {
    switch (status.toLowerCase()) {
      case "delivered":
        return "bg-green-100 text-green-800";
      case "processing":
        return "bg-yellow-100 text-yellow-800";
      case "shipped":
        return "bg-blue-100 text-blue-800";
      case "cancelled":
        return "bg-red-100 text-red-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const filteredOrders = orders.filter(
    (order) =>
      order._id?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      order.user?.username?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      order.user?.email?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (loading) {
    return <div className="p-8 text-center">Loading orders...</div>;
  }
  if (error) {
    return <div className="p-8 text-center text-red-500">{error}</div>;
  }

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
                <tr key={order._id} className="border-b hover:bg-gray-50">
                  <td className="py-4 text-sm font-medium">{order._id.slice(-6)}</td>
                  <td className="py-4">
                    <div>
                      <p className="text-sm font-medium">{order.user?.username || "-"}</p>
                      <p className="text-xs text-gray-600">{order.user?.email || "-"}</p>
                    </div>
                  </td>
                  <td className="py-4 text-sm">{new Date(order.createdAt).toLocaleDateString()}</td>
                  <td className="py-4 text-sm">{order.items.length}</td>
                  <td className="py-4 text-sm font-semibold">$ {(order.total ?? 0).toFixed(2)}</td>
                  <td className="py-4">
                    <span className={`text-xs px-2 py-1 rounded-full ${getStatusColor(order.status)}`}>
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
                        onChange={(e) => handleStatusUpdate(order._id, e.target.value)}
                        className="text-sm border rounded px-2 py-1 focus:outline-none focus:ring-1 focus:ring-blue-500"
                      >
                        <option value="processing">Processing</option>
                        <option value="shipped">Shipped</option>
                        <option value="delivered">Delivered</option>
                        <option value="cancelled">Cancelled</option>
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
