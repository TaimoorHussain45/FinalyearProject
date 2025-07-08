import React, { useState } from "react";
import { Search, Filter, Eye } from "lucide-react";

const OrdersOverview = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  const orders = [
    {
      id: "ORD-001",
      customerName: "John Doe",
      customerEmail: "john@example.com",
      total: 1299.99,
      status: "delivered",
      date: "2024-06-20",
      items: 2,
    },
    {
      id: "ORD-002",
      customerName: "Jane Smith",
      customerEmail: "jane@example.com",
      total: 599.99,
      status: "shipped",
      date: "2024-06-21",
      items: 1,
    },
    {
      id: "ORD-003",
      customerName: "Bob Johnson",
      customerEmail: "bob@example.com",
      total: 249.99,
      status: "processing",
      date: "2024-06-22",
      items: 1,
    },
    {
      id: "ORD-004",
      customerName: "Alice Brown",
      customerEmail: "alice@example.com",
      total: 899.99,
      status: "pending",
      date: "2024-06-23",
      items: 3,
    },
    {
      id: "ORD-005",
      customerName: "Charlie Wilson",
      customerEmail: "charlie@example.com",
      total: 1999.99,
      status: "shipped",
      date: "2024-06-24",
      items: 2,
    },
  ];

  const getStatusColor = (status) => {
    switch (status) {
      case "pending":
        return "bg-yellow-100 text-yellow-800";
      case "processing":
        return "bg-blue-100 text-blue-800";
      case "shipped":
        return "bg-purple-100 text-purple-800";
      case "delivered":
        return "bg-green-100 text-green-800";
      case "cancelled":
        return "bg-red-100 text-red-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const filteredOrders = orders.filter((order) => {
    const matchesSearch =
      order.customerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      order.customerEmail.toLowerCase().includes(searchTerm.toLowerCase()) ||
      order.id.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus =
      statusFilter === "all" || order.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const orderStats = {
    total: orders.length,
    pending: orders.filter((o) => o.status === "pending").length,
    processing: orders.filter((o) => o.status === "processing").length,
    shipped: orders.filter((o) => o.status === "shipped").length,
    delivered: orders.filter((o) => o.status === "delivered").length,
    totalRevenue: orders.reduce((sum, order) => sum + order.total, 0),
  };

  return (
    <div className="space-y-6">
      {/* Order Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Total Orders */}
        <div className="bg-white rounded-lg shadow p-4">
          <div className="text-center">
            <p className="text-2xl font-bold text-blue-600">
              {orderStats.total}
            </p>
            <p className="text-sm text-gray-600">Total Orders</p>
          </div>
        </div>

        {/* Pending */}
        <div className="bg-white rounded-lg shadow p-4">
          <div className="text-center">
            <p className="text-2xl font-bold text-yellow-600">
              {orderStats.pending}
            </p>
            <p className="text-sm text-gray-600">Pending</p>
          </div>
        </div>

        {/* Shipped */}
        <div className="bg-white rounded-lg shadow p-4">
          <div className="text-center">
            <p className="text-2xl font-bold text-purple-600">
              {orderStats.shipped}
            </p>
            <p className="text-sm text-gray-600">Shipped</p>
          </div>
        </div>

        {/* Total Revenue */}
        <div className="bg-white rounded-lg shadow p-4">
          <div className="text-center">
            <p className="text-2xl font-bold text-green-600">
              ${orderStats.totalRevenue.toLocaleString()}
            </p>
            <p className="text-sm text-gray-600">Total Revenue</p>
          </div>
        </div>
      </div>

      {/* Orders Table */}
      <div className="bg-white rounded-lg shadow">
        <div className="p-5 border-b">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <h3 className="text-lg font-semibold">
              Recent Orders ({filteredOrders.length})
            </h3>
            <div className="flex flex-col sm:flex-row gap-2 w-full sm:w-auto">
              {/* Search Input */}
              <div className="relative">
                <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search orders..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 w-full sm:w-64 border rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              {/* Status Filter */}
              <div className="relative">
                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="pl-10 w-full sm:w-40 border rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 appearance-none bg-white"
                >
                  <option value="all">All Status</option>
                  <option value="pending">Pending</option>
                  <option value="processing">Processing</option>
                  <option value="shipped">Shipped</option>
                  <option value="delivered">Delivered</option>
                  <option value="cancelled">Cancelled</option>
                </select>
                <Filter className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
              </div>
            </div>
          </div>
        </div>

        <div className="p-5">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b">
                  <th className="text-left py-3 px-2 text-sm font-medium text-gray-700">
                    Order ID
                  </th>
                  <th className="text-left py-3 px-2 text-sm font-medium text-gray-700">
                    Customer
                  </th>
                  <th className="text-left py-3 px-2 text-sm font-medium text-gray-700">
                    Date
                  </th>
                  <th className="text-left py-3 px-2 text-sm font-medium text-gray-700">
                    Items
                  </th>
                  <th className="text-left py-3 px-2 text-sm font-medium text-gray-700">
                    Total
                  </th>
                  <th className="text-left py-3 px-2 text-sm font-medium text-gray-700">
                    Status
                  </th>
                  <th className="text-left py-3 px-2 text-sm font-medium text-gray-700">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody>
                {filteredOrders.map((order) => (
                  <tr key={order.id} className="border-b hover:bg-gray-50">
                    <td className="py-4 px-2 text-sm font-medium">
                      {order.id}
                    </td>
                    <td className="py-4 px-2">
                      <div>
                        <p className="text-sm font-medium">
                          {order.customerName}
                        </p>
                        <p className="text-xs text-gray-600">
                          {order.customerEmail}
                        </p>
                      </div>
                    </td>
                    <td className="py-4 px-2 text-sm">
                      {new Date(order.date).toLocaleDateString()}
                    </td>
                    <td className="py-4 px-2 text-sm">{order.items}</td>
                    <td className="py-4 px-2 text-sm font-medium">
                      ${order.total.toFixed(2)}
                    </td>
                    <td className="py-4 px-2">
                      <span
                        className={`text-xs px-2 py-1 rounded-full ${getStatusColor(order.status)}`}
                      >
                        {order.status.charAt(0).toUpperCase() +
                          order.status.slice(1)}
                      </span>
                    </td>
                    <td className="py-4 px-2">
                      <button className="inline-flex items-center justify-center rounded-md border border-gray-300 p-1 text-sm hover:bg-gray-50 focus:outline-none focus:ring-1 focus:ring-blue-500">
                        <Eye className="h-4 w-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};
export default OrdersOverview;
