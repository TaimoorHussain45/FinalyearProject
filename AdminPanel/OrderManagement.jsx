import React, { useState, useEffect } from "react";
import { Search, Eye } from "lucide-react";
import axios from "axios";
import { BASE_URL, Routes } from "../src/constant/api";
import { adminInput, adminCardHeader, adminTableRow } from "./adminStyles";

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
        return "bg-green-100 dark:bg-green-900/40 text-green-800 dark:text-green-300";
      case "processing":
        return "bg-yellow-100 dark:bg-yellow-900/40 text-yellow-800 dark:text-yellow-300";
      case "shipped":
        return "bg-blue-100 dark:bg-blue-900/40 text-blue-800 dark:text-blue-300";
      case "cancelled":
        return "bg-red-100 dark:bg-red-900/40 text-red-800 dark:text-red-300";
      default:
        return "bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-100";
    }
  };

  const filteredOrders = orders.filter(
    (order) =>
      order._id?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      order.user?.username?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      order.user?.email?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (loading) {
    return <div className="p-8 text-center text-gray-600 dark:text-gray-400">Loading orders...</div>;
  }
  if (error) {
    return <div className="p-8 text-center text-red-500">{error}</div>;
  }

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow border border-sem-border-default dark:border-sem-border-default-dark">
      <div className={`p-5 ${adminCardHeader}`}>
        <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">Order Management</h3>
      </div>
      <div className="p-5">
        {/* Search */}
        <div className="flex items-center space-x-2 mb-6">
          <Search className="h-4 w-4 text-gray-400 dark:text-gray-500" />
          <input
            type="text"
            placeholder="Search orders..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className={`max-w-sm ${adminInput}`}
          />
        </div>

        {/* Orders Table */}
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className={`border-b ${adminCardHeader}`}>
                <th className="text-left py-3 text-sm font-medium text-gray-700 dark:text-gray-300">
                  Order ID
                </th>
                <th className="text-left py-3 text-sm font-medium text-gray-700 dark:text-gray-300">
                  Customer
                </th>
                <th className="text-left py-3 text-sm font-medium text-gray-700 dark:text-gray-300">
                  Date
                </th>
                <th className="text-left py-3 text-sm font-medium text-gray-700 dark:text-gray-300">
                  Items
                </th>
                <th className="text-left py-3 text-sm font-medium text-gray-700 dark:text-gray-300">
                  Total
                </th>
                <th className="text-left py-3 text-sm font-medium text-gray-700 dark:text-gray-300">
                  Status
                </th>
                <th className="text-left py-3 text-sm font-medium text-gray-700 dark:text-gray-300">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody>
              {filteredOrders.map((order) => (
                <tr key={order._id} className={`${adminTableRow}`}>
                  <td className="py-4 text-sm font-medium text-gray-900 dark:text-gray-100">{order._id.slice(-6)}</td>
                  <td className="py-4">
                    <div>
                      <p className="text-sm font-medium text-gray-900 dark:text-gray-100">{order.user?.username || "-"}</p>
                      <p className="text-xs text-gray-600 dark:text-gray-400">{order.user?.email || "-"}</p>
                    </div>
                  </td>
                  <td className="py-4 text-sm text-gray-900 dark:text-gray-100">{new Date(order.createdAt).toLocaleDateString()}</td>
                  <td className="py-4 text-sm text-gray-900 dark:text-gray-100">{order.items.length}</td>
                  <td className="py-4 text-sm font-semibold text-gray-900 dark:text-gray-100">$ {(order.total ?? 0).toFixed(2)}</td>
                  <td className="py-4">
                    <span className={`text-xs px-2 py-1 rounded-full ${getStatusColor(order.status)}`}>
                      {order.status}
                    </span>
                  </td>
                  <td className="py-4">
                    <div className="flex space-x-2">
                      <button className="inline-flex items-center justify-center rounded-md border border-gray-300 dark:border-gray-600 p-1 text-sm hover:bg-gray-50 dark:hover:bg-gray-700 focus:outline-none focus:ring-1 focus:ring-blue-500">
                        <Eye className="h-4 w-4" />
                      </button>
                      <select
                        value={order.status}
                        onChange={(e) => handleStatusUpdate(order._id, e.target.value)}
                        className={adminInput}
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
