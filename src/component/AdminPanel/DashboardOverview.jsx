import React from "react";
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
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
} from "recharts";

export const DashboardOverview = ({ onNavigate }) => {
  const stats = [
    {
      label: "Total Products",
      value: "156",
      change: "+12%",
      color: "blue",
      icon: Package,
    },
    {
      label: "Total Users",
      value: "1,247",
      change: "+8%",
      color: "green",
      icon: Users,
    },
    {
      label: "Total Orders",
      value: "3,891",
      change: "+15%",
      color: "purple",
      icon: ShoppingCart,
    },
    {
      label: "Revenue",
      value: "$47,389",
      change: "+23%",
      color: "orange",
      icon: DollarSign,
    },
    {
      label: "Total Sales",
      value: "8,532",
      change: "+18%",
      color: "red",
      icon: TrendingUp,
    },
    {
      label: "Active Users",
      value: "892",
      change: "+5%",
      color: "indigo",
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
    { name: "Smartphones", value: 35, sales: 2850, color: "#0088FE" },
    { name: "Laptops", value: 25, sales: 2040, color: "#00C49F" },
    { name: "Audio", value: 20, sales: 1630, color: "#FFBB28" },
    { name: "Accessories", value: 15, sales: 1220, color: "#FF8042" },
    { name: "Tablets", value: 5, sales: 410, color: "#8884D8" },
  ];

  const recentActivities = [
    {
      action: "New order #ORD-1234 received",
      time: "2 hours ago",
      type: "order",
      amount: "$299",
    },
    {
      action: 'Product "Gaming Mouse" updated',
      time: "4 hours ago",
      type: "product",
      amount: null,
    },
    {
      action: "New user registered",
      time: "6 hours ago",
      type: "user",
      amount: null,
    },
    {
      action: "Order #ORD-1230 completed",
      time: "8 hours ago",
      type: "order",
      amount: "$156",
    },
    {
      action: 'Product "Wireless Headphones" added',
      time: "10 hours ago",
      type: "product",
      amount: null,
    },
    {
      action: "New feedback received (4.5⭐)",
      time: "12 hours ago",
      type: "feedback",
      amount: null,
    },
  ];

  const topProducts = [
    { name: "iPhone 15 Pro", sales: 156, revenue: 155844, trend: "+12%" },
    { name: 'MacBook Pro 16"', sales: 89, revenue: 222411, trend: "+8%" },
    { name: "AirPods Pro 2", sales: 234, revenue: 58266, trend: "+25%" },
    { name: "Samsung Galaxy S24", sales: 98, revenue: 117402, trend: "+5%" },
    { name: "Sony WH-1000XM5", sales: 167, revenue: 66633, trend: "+18%" },
  ];

  return (
    <div className="space-y-6">
      {/* Welcome Section */}
      <div className="bg-gradient-to-r from-red-600 to-red-800 text-white p-6 rounded-lg">
        <h2 className="text-2xl font-bold mb-2">Welcome to Admin Dashboard</h2>
        <p className="text-red-100">
          Manage your e-commerce store with comprehensive tools and analytics
        </p>
      </div>

      {/* Quick Actions */}
      <div className="bg-white rounded-lg shadow">
        <div className="p-5 border-b">
          <h3 className="text-lg font-semibold">Quick Actions</h3>
        </div>
        <div className="p-5">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <button
              onClick={() => onNavigate("products")}
              className="flex items-center justify-center space-x-2 h-12 bg-blue-600 hover:bg-blue-700 text-white rounded-md px-4 py-2 transition-colors"
            >
              <Plus className="h-4 w-4" />
              <span>Add Product</span>
            </button>
            <button
              onClick={() => onNavigate("users")}
              className="flex items-center justify-center space-x-2 h-12 border border-gray-300 hover:bg-gray-50 rounded-md px-4 py-2 transition-colors"
            >
              <Users className="h-4 w-4" />
              <span>Manage Users</span>
            </button>
            <button
              onClick={() => onNavigate("orders")}
              className="flex items-center justify-center space-x-2 h-12 border border-gray-300 hover:bg-gray-50 rounded-md px-4 py-2 transition-colors"
            >
              <ShoppingCart className="h-4 w-4" />
              <span>View Orders</span>
            </button>
            <button
              onClick={() => onNavigate("sales")}
              className="flex items-center justify-center space-x-2 h-12 border border-gray-300 hover:bg-gray-50 rounded-md px-4 py-2 transition-colors"
            >
              <TrendingUp className="h-4 w-4" />
              <span>Sales Report</span>
            </button>
          </div>
        </div>
      </div>

      {/* Key Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {stats.map((stat, index) => {
          const IconComponent = stat.icon;
          return (
            <div
              key={index}
              className="bg-white rounded-lg shadow hover:shadow-lg transition-shadow"
            >
              <div className="p-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className={`p-2 rounded-lg bg-${stat.color}-100`}>
                      <IconComponent
                        className={`h-5 w-5 text-${stat.color}-600`}
                      />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-600">
                        {stat.label}
                      </p>
                      <p className="text-2xl font-bold text-gray-900">
                        {stat.value}
                      </p>
                    </div>
                  </div>
                  <span
                    className={`text-green-600 text-sm font-medium bg-green-50 px-2 py-1 rounded-full`}
                  >
                    {stat.change}
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Sales Trend Chart */}
        <div className="bg-white rounded-lg shadow">
          <div className="p-5 border-b">
            <h3 className="text-lg font-semibold flex items-center gap-2">
              <TrendingUp className="h-5 w-5" />
              Sales Trend (Last 6 Months)
            </h3>
          </div>
          <div className="p-5">
            <div style={{ width: "100%", height: "300px" }}>
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={salesData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip
                    formatter={(value, name) => [
                      name === "sales" ? `$${value}` : value,
                      name === "sales"
                        ? "Sales"
                        : name === "orders"
                          ? "Orders"
                          : "Revenue",
                    ]}
                  />
                  <Line
                    type="monotone"
                    dataKey="revenue"
                    stroke="#8884d8"
                    strokeWidth={2}
                    name="revenue"
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Product Categories Chart */}
        <div className="bg-white rounded-lg shadow">
          <div className="p-5 border-b">
            <h3 className="text-lg font-semibold flex items-center gap-2">
              <Package className="h-5 w-5" />
              Sales by Category
            </h3>
          </div>
          <div className="p-5">
            <div style={{ width: "100%", height: "300px" }}>
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={productCategories}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, percent }) =>
                      `${name} ${(percent * 100).toFixed(0)}%`
                    }
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {productCategories.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip formatter={(value) => [`${value}%`, "Share"]} />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </div>

      {/* Top Products and Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Top Products */}
        <div className="bg-white rounded-lg shadow">
          <div className="p-5 border-b">
            <h3 className="text-lg font-semibold flex items-center gap-2">
              <Eye className="h-5 w-5" />
              Top Selling Products
            </h3>
          </div>
          <div className="p-5">
            <div className="space-y-4">
              {topProducts.map((product, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
                >
                  <div className="flex items-center space-x-4">
                    <span className="font-bold text-lg text-gray-600 bg-white rounded-full w-8 h-8 flex items-center justify-center">
                      #{index + 1}
                    </span>
                    <div>
                      <h3 className="font-semibold">{product.name}</h3>
                      <p className="text-sm text-gray-600">
                        {product.sales} units sold
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold text-green-600">
                      ${product.revenue.toLocaleString()}
                    </p>
                    <p className="text-sm text-green-600">{product.trend}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Recent Activity */}
        <div className="bg-white rounded-lg shadow">
          <div className="p-5 border-b">
            <h3 className="text-lg font-semibold flex items-center gap-2">
              <Activity className="h-5 w-5" />
              Recent Activity
            </h3>
          </div>
          <div className="p-5">
            <div className="space-y-4">
              {recentActivities.map((activity, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between py-3 border-b last:border-b-0"
                >
                  <div className="flex items-center space-x-3">
                    <div
                      className={`w-3 h-3 rounded-full ${
                        activity.type === "order"
                          ? "bg-green-500"
                          : activity.type === "product"
                            ? "bg-blue-500"
                            : activity.type === "user"
                              ? "bg-purple-500"
                              : "bg-orange-500"
                      }`}
                    ></div>
                    <div>
                      <span className="text-sm font-medium">
                        {activity.action}
                      </span>
                      {activity.amount && (
                        <span className="text-sm text-green-600 font-semibold ml-2">
                          {activity.amount}
                        </span>
                      )}
                    </div>
                  </div>
                  <span className="text-xs text-gray-500">{activity.time}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
