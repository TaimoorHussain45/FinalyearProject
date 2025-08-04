import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { BASE_URL, Routes } from '../src/constant/api';
import { 
  SalesTrendChart, 
  ProductPerformanceChart, 
  CategoryPerformanceChart, 
  UserActivityChart, 
  RevenueAnalyticsChart, 
  LiveStatsCards 
} from '../src/components/charts/LiveCharts';
import { Link } from 'react-router-dom';
import { FaWarehouse, FaBox, FaChartLine, FaUsers, FaCog, FaCreditCard, FaBullhorn } from 'react-icons/fa';

const AdminDashboard = () => {
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalOrders: 0,
    totalRevenue: 0,
    totalProducts: 0
  });
  const [users, setUsers] = useState([]);
  const [recentActivity, setRecentActivity] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedPeriod, setSelectedPeriod] = useState('7d');

  useEffect(() => {
    fetchDashboardData();
    const interval = setInterval(fetchDashboardData, 30000); // Refresh every 30 seconds
    return () => clearInterval(interval);
  }, []);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      const [statsRes, usersRes, activityRes] = await Promise.all([
        axios.get(`${BASE_URL}${Routes.ADMIN}/stats`, {
          headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
        }),
        axios.get(`${BASE_URL}${Routes.ADMIN}/users`, {
          headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
        }),
        axios.get(`${BASE_URL}${Routes.ADMIN}/activity`, {
          headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
        })
      ]);

      setStats(statsRes.data.stats || {});
      setUsers(usersRes.data.users || []);
      setRecentActivity(activityRes.data.activity || []);
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Admin Dashboard</h1>
          <p className="text-gray-600 mt-2">Real-time analytics and insights</p>
          
          {/* Quick Navigation */}
          <div className="mt-6 grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
            <Link
              to="/marketing-dashboard"
              className="bg-white p-4 rounded-lg shadow hover:shadow-md transition-shadow flex flex-col items-center text-center"
            >
              <FaBullhorn className="text-pink-600 text-2xl mb-2" />
              <span className="text-sm font-medium">Marketing</span>
            </Link>
            <Link
              to="/inventory-management"
              className="bg-white p-4 rounded-lg shadow hover:shadow-md transition-shadow flex flex-col items-center text-center"
            >
              <FaWarehouse className="text-blue-600 text-2xl mb-2" />
              <span className="text-sm font-medium">Inventory</span>
            </Link>
            <Link
              to="/order-management"
              className="bg-white p-4 rounded-lg shadow hover:shadow-md transition-shadow flex flex-col items-center text-center"
            >
              <FaBox className="text-green-600 text-2xl mb-2" />
              <span className="text-sm font-medium">Orders</span>
            </Link>
            <Link
              to="/payment-management"
              className="bg-white p-4 rounded-lg shadow hover:shadow-md transition-shadow flex flex-col items-center text-center"
            >
              <FaCreditCard className="text-red-600 text-2xl mb-2" />
              <span className="text-sm font-medium">Payments</span>
            </Link>
            <Link
              to="/DashboardOverview"
              className="bg-white p-4 rounded-lg shadow hover:shadow-md transition-shadow flex flex-col items-center text-center"
            >
              <FaChartLine className="text-purple-600 text-2xl mb-2" />
              <span className="text-sm font-medium">Analytics</span>
            </Link>
            <Link
              to="/UsersOverview"
              className="bg-white p-4 rounded-lg shadow hover:shadow-md transition-shadow flex flex-col items-center text-center"
            >
              <FaUsers className="text-orange-600 text-2xl mb-2" />
              <span className="text-sm font-medium">Users</span>
            </Link>
            <Link
              to="/SystemSettings"
              className="bg-white p-4 rounded-lg shadow hover:shadow-md transition-shadow flex flex-col items-center text-center"
            >
              <FaCog className="text-gray-600 text-2xl mb-2" />
              <span className="text-sm font-medium">Settings</span>
            </Link>
          </div>
        </div>

        {/* Live Stats Cards */}
        <div className="mb-8">
          <LiveStatsCards />
        </div>

        {/* Charts Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {/* Sales Trend Chart */}
          <div className="bg-white p-6 rounded-lg shadow">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-semibold">Sales Trend</h2>
              <select 
                value={selectedPeriod} 
                onChange={(e) => setSelectedPeriod(e.target.value)}
                className="px-3 py-1 border border-gray-300 rounded text-sm"
              >
                <option value="7d">Last 7 Days</option>
                <option value="30d">Last 30 Days</option>
                <option value="90d">Last 90 Days</option>
                <option value="1y">Last Year</option>
              </select>
            </div>
            <SalesTrendChart period={selectedPeriod} height={300} />
          </div>

          {/* Revenue Analytics */}
          <div className="bg-white p-6 rounded-lg shadow">
            <h2 className="text-xl font-semibold mb-4">Monthly Revenue</h2>
            <RevenueAnalyticsChart height={300} />
          </div>

          {/* Product Performance */}
          <div className="bg-white p-6 rounded-lg shadow">
            <h2 className="text-xl font-semibold mb-4">Top Products</h2>
            <ProductPerformanceChart height={400} />
          </div>

          {/* Category Performance */}
          <div className="bg-white p-6 rounded-lg shadow">
            <h2 className="text-xl font-semibold mb-4">Category Performance</h2>
            <CategoryPerformanceChart height={300} />
          </div>

          {/* User Activity */}
          <div className="bg-white p-6 rounded-lg shadow lg:col-span-2">
            <h2 className="text-xl font-semibold mb-4">User Activity (Last 30 Days)</h2>
            <UserActivityChart height={300} />
          </div>
        </div>

        {/* Users and Activity Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Recent Users */}
          <div className="bg-white p-6 rounded-lg shadow">
            <h2 className="text-xl font-semibold mb-4">Recent Users</h2>
            <div className="space-y-3">
              {users.slice(0, 5).map((user) => (
                <div key={user._id} className="flex items-center justify-between p-3 bg-gray-50 rounded">
                  <div>
                    <p className="font-medium">{user.username}</p>
                    <p className="text-sm text-gray-600">{user.email}</p>
                  </div>
                  <span className="text-xs text-gray-500">
                    {new Date(user.createdAt).toLocaleDateString()}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Recent Activity */}
          <div className="bg-white p-6 rounded-lg shadow">
            <h2 className="text-xl font-semibold mb-4">Recent Activity</h2>
            <div className="space-y-3">
              {recentActivity.slice(0, 5).map((activity, index) => (
                <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded">
                  <div>
                    <p className="font-medium">{activity.action}</p>
                    <p className="text-sm text-gray-600">{activity.description}</p>
                  </div>
                  <span className="text-xs text-gray-500">
                    {new Date(activity.timestamp).toLocaleDateString()}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard; 