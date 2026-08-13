import React, { useState, useEffect, useRef } from 'react';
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
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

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
  const [adminProfile, setAdminProfile] = useState(null);
  const [uploadingImage, setUploadingImage] = useState(false);
  const fileInputRef = useRef();

  const IMAGE_BASE_URL = BASE_URL.replace('/api/', '/');

  useEffect(() => {
    fetchDashboardData();
    fetchAdminProfile();
    const interval = setInterval(fetchDashboardData, 30000); // Refresh every 30 seconds
    return () => clearInterval(interval);
  }, []);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      const [statsRes, usersRes, activityRes] = await Promise.all([
        axios.get(`${BASE_URL}${Routes.ADMINSTATS}`, {
          headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
        }),
        axios.get(`${BASE_URL}${Routes.ADMINUSERS}`, {
          headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
        }),
        axios.get(`${BASE_URL}${Routes.ADMINACTIVITY}`, {
          headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
        })
      ]);

      setStats(statsRes.data.stats || {
        totalUsers: 0,
        totalOrders: 0,
        totalRevenue: 0,
        totalProducts: 0
      });
      setUsers(usersRes.data.users || []);
      setRecentActivity(Array.isArray(activityRes.data.activity) ? activityRes.data.activity : []);
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
      if (error.response?.status === 401 || error.response?.status === 403) {
        // Handle authentication/authorization errors
        console.error('Authentication error - redirecting to login');
        // You might want to redirect to login here
      } else {
        console.error('API Error details:', {
          status: error.response?.status,
          message: error.response?.data?.message,
          url: error.config?.url
        });
      }
    } finally {
      setLoading(false);
    }
  };

  const fetchAdminProfile = async () => {
    try {
      const response = await axios.get(`${BASE_URL}${Routes.USERPROFILE}`, {
        headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
      });
      setAdminProfile(response.data.user);
    } catch (error) {
      console.error('Error fetching admin profile:', error);
    }
  };

  const handleProfileImageChange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    // Validate file type
    if (!file.type.startsWith('image/')) {
      toast.error('Please select a valid image file');
      return;
    }

    // Validate file size (5MB limit)
    if (file.size > 5 * 1024 * 1024) {
      toast.error('Image size should be less than 5MB');
      return;
    }

    const formData = new FormData();
    formData.append('image', file);

    setUploadingImage(true);
    try {
      const response = await axios.post(
        `${BASE_URL}${Routes.UPLOADPROFILEIMAGE}`,
        formData,
        {
          headers: {
            'Authorization': `Bearer ${localStorage.getItem('token')}`,
            'Content-Type': 'multipart/form-data'
          }
        }
      );

      if (response.data.success) {
        setAdminProfile(prev => ({
          ...prev,
          profileImage: response.data.profileImage
        }));
        toast.success('Profile picture updated successfully!');
      }
    } catch (error) {
      console.error('Error uploading profile image:', error);
      toast.error(error.response?.data?.message || 'Failed to upload profile image');
    } finally {
      setUploadingImage(false);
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
    <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100">Admin Dashboard</h1>
          <p className="text-gray-600 dark:text-gray-400 mt-2">Real-time analytics and insights</p>
          
          {/* Admin Profile Section */}
          <div className="mt-6 bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
            <div className="flex items-center space-x-6">
              {/* Profile Picture */}
              <div className="relative">
                <div className="w-20 h-20 rounded-full bg-gray-200 dark:bg-gray-600 flex items-center justify-center text-2xl font-bold text-blue-600 overflow-hidden">
                  {adminProfile?.profileImage ? (
                    <img
                      src={IMAGE_BASE_URL + adminProfile.profileImage.replace(/^\//, '')}
                      alt="Admin Profile"
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        console.error("Profile image failed to load:", e.target.src);
                        e.target.style.display = 'none';
                        e.target.nextSibling.style.display = 'flex';
                      }}
                      onLoad={() => {
                        console.log("Profile image loaded successfully:", adminProfile.profileImage);
                      }}
                    />
                  ) : null}
                  <div className={`w-full h-full flex items-center justify-center text-2xl font-bold text-blue-600 ${adminProfile?.profileImage ? 'hidden' : ''}`}>
                    {adminProfile?.username?.charAt(0).toUpperCase() || "A"}
                  </div>
                </div>
                <button
                  className="absolute bottom-0 right-0 bg-primary-600 text-white rounded-full p-1 hover:bg-primary-700 transition-colors"
                  onClick={() => fileInputRef.current.click()}
                  title="Change profile picture"
                  disabled={uploadingImage}
                >
                  {uploadingImage ? (
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                  ) : (
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536M9 13l6-6m2 2a2.828 2.828 0 11-4-4 2.828 2.828 0 014 4z" />
                    </svg>
                  )}
                </button>
                <input
                  type="file"
                  accept="image/*"
                  ref={fileInputRef}
                  style={{ display: "none" }}
                  onChange={handleProfileImageChange}
                />
              </div>
              
              {/* Admin Info */}
              <div className="flex-1">
                <h2 className="text-xl font-semibold text-gray-800 dark:text-gray-100">
                  {adminProfile?.username || "Admin User"}
                </h2>
                <p className="text-gray-600 dark:text-gray-400">
                  {adminProfile?.email || "admin@example.com"}
                </p>
                <div className="flex items-center mt-2">
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 dark:bg-green-900/40 text-green-800 dark:text-green-300">
                    <svg className="w-3 h-3 mr-1" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    Administrator
                  </span>
                </div>
              </div>
              
              {/* Quick Stats */}
              <div className="hidden md:flex space-x-6">
                <div className="text-center">
                  <div className="text-2xl font-bold text-blue-600">{stats.totalUsers || 0}</div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">Total Users</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-green-600">{stats.totalOrders || 0}</div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">Total Orders</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-purple-600">${stats.totalRevenue?.toLocaleString() || 0}</div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">Revenue</div>
                </div>
              </div>
            </div>
          </div>
          
          {/* Quick Navigation */}
          <div className="mt-6 grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
            <Link
              to="/marketing-dashboard"
              className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow hover:shadow-md transition-shadow flex flex-col items-center text-center"
            >
              <FaBullhorn className="text-pink-600 text-2xl mb-2" />
              <span className="text-sm font-medium">Marketing</span>
            </Link>
            <Link
              to="/inventory-management"
              className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow hover:shadow-md transition-shadow flex flex-col items-center text-center"
            >
              <FaWarehouse className="text-blue-600 text-2xl mb-2" />
              <span className="text-sm font-medium">Inventory</span>
            </Link>
            <Link
              to="/order-management"
              className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow hover:shadow-md transition-shadow flex flex-col items-center text-center"
            >
              <FaBox className="text-green-600 text-2xl mb-2" />
              <span className="text-sm font-medium">Orders</span>
            </Link>
            <Link
              to="/payment-management"
              className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow hover:shadow-md transition-shadow flex flex-col items-center text-center"
            >
              <FaCreditCard className="text-red-600 text-2xl mb-2" />
              <span className="text-sm font-medium">Payments</span>
            </Link>
            <Link
              to="/OrdersOverview"
              className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow hover:shadow-md transition-shadow flex flex-col items-center text-center"
            >
              <FaChartLine className="text-purple-600 text-2xl mb-2" />
              <span className="text-sm font-medium">Analytics</span>
            </Link>
            <Link
              to="/UsersManagement"
              className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow hover:shadow-md transition-shadow flex flex-col items-center text-center"
            >
              <FaUsers className="text-orange-600 text-2xl mb-2" />
              <span className="text-sm font-medium">Users</span>
            </Link>
            <Link
              to="/SystemSettings"
              className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow hover:shadow-md transition-shadow flex flex-col items-center text-center"
            >
              <FaCog className="text-gray-600 dark:text-gray-400 text-2xl mb-2" />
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
          <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-semibold">Sales Trend</h2>
              <select 
                value={selectedPeriod} 
                onChange={(e) => setSelectedPeriod(e.target.value)}
                className="px-3 py-1 border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 rounded text-sm"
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
          <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow">
            <h2 className="text-xl font-semibold mb-4 text-gray-900 dark:text-gray-100">Monthly Revenue</h2>
            <RevenueAnalyticsChart height={300} />
          </div>

          {/* Product Performance */}
          <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow">
            <h2 className="text-xl font-semibold mb-4 text-gray-900 dark:text-gray-100">Top Products</h2>
            <ProductPerformanceChart height={400} />
          </div>

          {/* Category Performance */}
          <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow">
            <h2 className="text-xl font-semibold mb-4 text-gray-900 dark:text-gray-100">Category Performance</h2>
            <CategoryPerformanceChart height={300} />
          </div>

          {/* User Activity */}
          <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow lg:col-span-2">
            <h2 className="text-xl font-semibold mb-4 text-gray-900 dark:text-gray-100">User Activity (Last 30 Days)</h2>
            <UserActivityChart height={300} />
          </div>
        </div>

        {/* Users and Activity Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Recent Users */}
          <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow">
            <h2 className="text-xl font-semibold mb-4 text-gray-900 dark:text-gray-100">Recent Users</h2>
            <div className="space-y-3">
              {users.slice(0, 5).map((user) => (
                <div key={user._id} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded">
                  <div>
                    <p className="font-medium">{user.username}</p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">{user.email}</p>
                  </div>
                  <span className="text-xs text-gray-500 dark:text-gray-400">
                    {new Date(user.createdAt).toLocaleDateString()}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Recent Activity */}
          <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow">
            <h2 className="text-xl font-semibold mb-4 text-gray-900 dark:text-gray-100">Recent Activity</h2>
            <div className="space-y-3">
              {recentActivity.slice(0, 5).map((activity, index) => (
                <div key={index} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded">
                  <div>
                    <p className="font-medium">{activity.action}</p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">{activity.description}</p>
                  </div>
                  <span className="text-xs text-gray-500 dark:text-gray-400">
                    {new Date(activity.timestamp).toLocaleDateString()}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      <ToastContainer />
    </div>
  );
};

export default AdminDashboard; 