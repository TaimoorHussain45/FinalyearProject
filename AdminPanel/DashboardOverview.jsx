import React from "react";
import { useNavigate } from "react-router-dom";
import {
  Plus,
  Users,
  ShoppingCart,
  TrendingUp,
  Package,
  DollarSign,
  Activity,
  Eye,
} from "lucide-react";
import {
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  PieChart,
  Pie,
  Cell,
} from "recharts";

const DashboardOverview = () => {
  const navigate = useNavigate();

  const onNavigate = (path) => {
    switch (path) {
      case "products":
        return navigate("/ProductManagement");
      case "orders":
        return navigate("/OrderManagement");
      case "sales":
        return navigate("/OrdersOverview");
      default:
        return alert("This section is under development.");
    }
  };

  const stats = [
    {
      label: "Total Products",
      value: "156",
      change: "+12%",
      bg: "bg-blue-100",
      text: "text-blue-600",
      icon: Package,
    },
    {
      label: "Total Users",
      value: "1,247",
      change: "+8%",
      bg: "bg-green-100",
      text: "text-green-600",
      icon: Users,
    },
    {
      label: "Total Orders",
      value: "3,891",
      change: "+15%",
      bg: "bg-purple-100",
      text: "text-purple-600",
      icon: ShoppingCart,
    },
    {
      label: "Revenue",
      value: "$47,389",
      change: "+23%",
      bg: "bg-orange-100",
      text: "text-orange-600",
      icon: DollarSign,
    },
    {
      label: "Total Sales",
      value: "8,532",
      change: "+18%",
      bg: "bg-red-100",
      text: "text-red-600",
      icon: TrendingUp,
    },
    {
      label: "Active Users",
      value: "892",
      change: "+5%",
      bg: "bg-indigo-100",
      text: "text-indigo-600",
      icon: Activity,
    },
  ];

  const salesData = [
    { month: "Jan", sales: 4500, orders: 89, revenue: 12400 },
    { month: "Feb", sales: 5200, orders: 102, revenue: 14800 },
    { month: "Mar", sales: 4800, orders: 95, revenue: 13200 },
    { month: "Apr", sales: 6100, orders: 118, revenue: 16900 },
    { month: "May", sales: 7200, orders: 134, revenue: 19400 },
    { month: "Jun", sales: 8900, orders: 167, revenue: 24100 },
  ];

  const productCategories = [
    { name: "T-Shirts", value: 35, color: "#0088FE" },
    { name: "Gym Clothes", value: 25, color: "#00C49F" },
    { name: "Casual T-Shirts", value: 20, color: "#FFBB28" },
    { name: "Plain T-Shirts ", value: 15, color: "#FF8042" },
    { name: "Denim Jeans", value: 5, color: "#8884D8" },
  ];

  const recentActivities = [
    {
      action: "New order #ORD-1234 received",
      time: "2h ago",
      type: "order",
      amount: "$299",
    },
    {
      action: 'Product "Gaming Mouse" updated',
      time: "4h ago",
      type: "product",
    },
    { action: "New user registered", time: "6h ago", type: "user" },
    {
      action: "Order #ORD-1230 completed",
      time: "8h ago",
      type: "order",
      amount: "$156",
    },
    {
      action: 'Product "Wireless Headphones" added',
      time: "10h ago",
      type: "product",
    },
    {
      action: "New feedback received (4.5⭐)",
      time: "12h ago",
      type: "feedback",
    },
  ];

  const topProducts = [
    { name: "Men's T-Shirt", sales: 356, revenue: 24890, trend: "+15%" },
    { name: "Plain Shirts", sales: 192, revenue: 31840, trend: "+12%" },
    { name: "Denim Jeans", sales: 278, revenue: 55600, trend: "+20%" },
    { name: "Gym Clothes", sales: 221, revenue: 38490, trend: "+9%" },
    { name: "Casual T-Shirts", sales: 413, revenue: 28910, trend: "+18%" },
  ];

  return (
    <div className="space-y-6 p-4">
      {/* Welcome */}
      <div className="bg-gradient-to-r from-red-600 to-red-800 text-white p-6 rounded-lg">
        <h2 className="text-2xl font-bold mb-1">Welcome to Admin Dashboard</h2>
        <p className="text-red-100">
          Manage your e-commerce store with powerful tools and analytics.
        </p>
      </div>

      {/* Quick Actions */}
      <div className="bg-white rounded-lg shadow">
        <div className="p-5 border-b">
          <h3 className="text-lg font-semibold">Quick Actions</h3>
        </div>
        <div className="p-5 grid grid-cols-2 md:grid-cols-4 gap-4">
          <button
            onClick={() => onNavigate("products")}
            className="flex items-center justify-center space-x-2 h-12 bg-blue-600 hover:bg-blue-700 text-white rounded-md transition"
          >
            <Plus className="w-4 h-4" />
            <span>Add Product</span>
          </button>
          <button
            onClick={() => onNavigate("users")}
            className="flex items-center justify-center space-x-2 h-12 border border-gray-300 hover:bg-gray-50 rounded-md"
          >
            <Users className="w-4 h-4" />
            <span>Manage Users</span>
          </button>
          <button
            onClick={() => onNavigate("orders")}
            className="flex items-center justify-center space-x-2 h-12 border border-gray-300 hover:bg-gray-50 rounded-md"
          >
            <ShoppingCart className="w-4 h-4" />
            <span>View Orders</span>
          </button>
          <button
            onClick={() => onNavigate("sales")}
            className="flex items-center justify-center space-x-2 h-12 border border-gray-300 hover:bg-gray-50 rounded-md"
          >
            <TrendingUp className="w-4 h-4" />
            <span>Sales Report</span>
          </button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {stats.map((item, i) => {
          const Icon = item.icon;
          return (
            <div key={i} className="bg-white rounded-lg shadow">
              <div className="p-6 flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div className={`p-3 rounded-md ${item.bg}`}>
                    <Icon className={`h-6 w-6 ${item.text}`} />
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">{item.label}</p>
                    <h4 className="text-xl font-semibold">{item.value}</h4>
                  </div>
                </div>
                <span className="text-green-600 bg-green-100 text-sm font-medium px-2 py-1 rounded-full">
                  {item.change}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-lg shadow">
          <div className="p-5 border-b font-semibold text-lg flex items-center gap-2">
            <TrendingUp className="h-5 w-5" />
            Sales Trend
          </div>
          <div className="p-5 h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={salesData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Line type="monotone" dataKey="revenue" stroke="#8884d8" />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow">
          <div className="p-5 border-b font-semibold text-lg flex items-center gap-2">
            <Package className="h-5 w-5" />
            Sales by Category
          </div>
          <div className="p-5 h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={productCategories}
                  cx="50%"
                  cy="50%"
                  outerRadius={80}
                  labelLine={false}
                  label={({ name, percent }) =>
                    `${name} ${(percent * 100).toFixed(0)}%`
                  }
                  dataKey="value"
                >
                  {productCategories.map((entry, idx) => (
                    <Cell key={`cell-${idx}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Top Products and Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-lg shadow">
          <div className="p-5 border-b font-semibold text-lg flex items-center gap-2">
            <Eye className="h-5 w-5" />
            Top Selling Products
          </div>
          <div className="p-5 space-y-4">
            {topProducts.map((prod, i) => (
              <div
                key={i}
                className="flex justify-between items-center bg-gray-50 p-4 rounded-md hover:bg-gray-100"
              >
                <div className="flex items-center gap-4">
                  <span className="w-8 h-8 flex items-center justify-center font-bold bg-white border rounded-full text-gray-600">
                    #{i + 1}
                  </span>
                  <div>
                    <p className="font-semibold">{prod.name}</p>
                    <p className="text-sm text-gray-500">
                      {prod.sales} units sold
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-semibold text-green-600">
                    ${prod.revenue.toLocaleString()}
                  </p>
                  <p className="text-sm text-green-600">{prod.trend}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-lg shadow">
          <div className="p-5 border-b font-semibold text-lg flex items-center gap-2">
            <Activity className="h-5 w-5" />
            Recent Activity
          </div>
          <div className="p-5 space-y-4">
            {recentActivities.map((act, i) => (
              <div key={i} className="flex justify-between items-center">
                <div className="flex items-center gap-3">
                  <span
                    className={`w-3 h-3 rounded-full ${
                      act.type === "order"
                        ? "bg-green-500"
                        : act.type === "product"
                          ? "bg-blue-500"
                          : act.type === "user"
                            ? "bg-purple-500"
                            : "bg-orange-500"
                    }`}
                  ></span>
                  <div>
                    <span className="text-sm font-medium">{act.action}</span>
                    {act.amount && (
                      <span className="ml-2 text-sm font-semibold text-green-600">
                        {act.amount}
                      </span>
                    )}
                  </div>
                </div>
                <span className="text-xs text-gray-500">{act.time}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardOverview;
