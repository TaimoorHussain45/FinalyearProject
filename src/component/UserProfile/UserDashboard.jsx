import React, { useState, useEffect, useRef } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import { BASE_URL, Routes } from "../../constant/api";
import { SalesTrendChart, LiveStatsCards } from "../../components/charts/LiveCharts";
import { toast } from "react-toastify";
import { FaUser, FaShoppingBag, FaHeart, FaStar, FaMapMarkerAlt, FaCog, FaBell, FaListAlt } from "react-icons/fa";
import { useAuth } from "../../Context/AuthContext";
import defaultAvatar from "/Images/profilePicture.jpeg";
import { resolveProductImage, resolveProductImageUrl } from "../../utils/productImage";
import { wishlistService } from "../../services/apiService";
import { withInFlightGuard } from "../../utils/inFlightGuard";

const tabs = [
  { key: "dashboard", label: "Dashboard" },
  { key: "profile", label: "Profile" },
  { key: "orders", label: "Orders" },
  { key: "wishlist", label: "Wishlist" },
  { key: "reviews", label: "Reviews" },
  { key: "address", label: "Address" },
  { key: "notifications", label: "Notifications" },
  { key: "settings", label: "Settings" },
];

const IMAGE_BASE_URL = BASE_URL.replace('/api/', '/');

const UserDashboard = () => {
  const [activeTab, setActiveTab] = useState("dashboard");
  const [user, setUser] = useState(null);
  const [orders, setOrders] = useState([]);
  const [wishlist, setWishlist] = useState([]);
  const [reviews, setReviews] = useState([]);
  const [address, setAddress] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [settingsForm, setSettingsForm] = useState({ username: "", email: "", phone: "", password: "" });
  const [addressForm, setAddressForm] = useState({ street: "", city: "", province: "", postalCode: "", country: "" });
  const [savingSettings, setSavingSettings] = useState(false);
  const [savingAddress, setSavingAddress] = useState(false);
  const [orderDetails, setOrderDetails] = useState(null);
  const [orderDetailsLoading, setOrderDetailsLoading] = useState(false);
  const [uploadingImage, setUploadingImage] = useState(false);
  const [notifications, setNotifications] = useState([]);
  const [loadingNotifications, setLoadingNotifications] = useState(false);
  const [markingRead, setMarkingRead] = useState(false);

  const token = localStorage.getItem("token");
  const { user: authUser } = useAuth();
  const fileInputRef = useRef();

  // Debug token
  useEffect(() => {
    console.log("UserDashboard - Token available:", !!token);
    console.log("UserDashboard - Token value:", token ? token.substring(0, 20) + "..." : "No token");
    console.log("UserDashboard - Auth user from context:", authUser);
  }, [token, authUser]);

  // Fetch all user data
  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      setError(null);
      try {
        // Fetch user profile (with address)
        const userRes = await axios.get(
          `${BASE_URL}${Routes.USERPROFILE}`,
          { headers: { Authorization: `Bearer ${token}` } }
        );
        console.log("User profile data:", userRes.data.user);
        console.log("Profile image path:", userRes.data.user.profileImage);
        setUser(userRes.data.user);
        setSettingsForm({
          username: userRes.data.user.username || "",
          email: userRes.data.user.email || "",
          phone: userRes.data.user.phone || "",
          password: "",
        });
        // Address (if present)
        if (userRes.data.user.address) {
          setAddress(userRes.data.user.address);
          setAddressForm({
            street: userRes.data.user.address.street || "",
            city: userRes.data.user.address.city || "",
            province: userRes.data.user.address.state || "",
            postalCode: userRes.data.user.address.postalCode || "",
            country: userRes.data.user.address.country || "",
          });
        } else {
          setAddressForm({ street: "", city: "", province: "", postalCode: "", country: "" });
        }
        // Fetch orders
        const ordersRes = await axios.get(
          `${BASE_URL}${Routes.GETMYORDERS}`,
          { headers: { Authorization: `Bearer ${token}` } }
        );
        setOrders(ordersRes.data.orders || []);
        // Fetch wishlist
        const wishlistRes = await axios.get(
          `${BASE_URL}${Routes.GETWISHLIST}`,
          { headers: { Authorization: `Bearer ${token}` } }
        );
        console.log("Wishlist API Response:", wishlistRes.data); // Debug log
        // Handle the correct backend response structure
        const wishlistData = wishlistRes.data.wishlist?.items || [];
        console.log("Processed wishlist data:", wishlistData); // Debug log
        console.log("Wishlist items count:", wishlistData.length); // Debug log
        setWishlist(wishlistData);
        // Fetch reviews
        const reviewsRes = await axios.get(
          `${BASE_URL}${Routes.GETMYREVIEWS}`,
          { headers: { Authorization: `Bearer ${token}` } }
        );
        setReviews(reviewsRes.data.reviews || []);
      } catch (err) {
        console.error("Dashboard data fetch error:", err);
        console.error("Error response:", err.response);
        const errorMessage = err.response?.data?.message || "Failed to load dashboard data";
        setError(errorMessage);
        toast.error(errorMessage);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
    // eslint-disable-next-line
  }, []);

  // Retry function
  const handleRetry = () => {
    setError(null);
    setLoading(true);
    // Re-fetch data
    const fetchData = async () => {
      try {
        // Fetch user profile (with address)
        const userRes = await axios.get(
          `${BASE_URL}${Routes.USERPROFILE}`,
          { headers: { Authorization: `Bearer ${token}` } }
        );
        setUser(userRes.data.user);
        setSettingsForm({
          username: userRes.data.user.username || "",
          email: userRes.data.user.email || "",
          phone: userRes.data.user.phone || "",
          password: "",
        });
        // Address (if present)
        if (userRes.data.user.address) {
          setAddress(userRes.data.user.address);
          setAddressForm({
            street: userRes.data.user.address.street || "",
            city: userRes.data.user.address.city || "",
            province: userRes.data.user.address.state || "",
            postalCode: userRes.data.user.address.postalCode || "",
            country: userRes.data.user.address.country || "",
          });
        } else {
          setAddressForm({ street: "", city: "", province: "", postalCode: "", country: "" });
        }
        // Fetch orders
        const ordersRes = await axios.get(
          `${BASE_URL}${Routes.GETMYORDERS}`,
          { headers: { Authorization: `Bearer ${token}` } }
        );
        setOrders(ordersRes.data.orders || []);
        // Fetch wishlist
        const wishlistRes = await axios.get(
          `${BASE_URL}${Routes.GETWISHLIST}`,
          { headers: { Authorization: `Bearer ${token}` } }
        );
        const wishlistData = wishlistRes.data.wishlist?.items || [];
        setWishlist(wishlistData);
        // Fetch reviews
        const reviewsRes = await axios.get(
          `${BASE_URL}${Routes.GETMYREVIEWS}`,
          { headers: { Authorization: `Bearer ${token}` } }
        );
        setReviews(reviewsRes.data.reviews || []);
      } catch (err) {
        console.error("Retry fetch error:", err);
        const errorMessage = err.response?.data?.message || "Failed to load dashboard data";
        setError(errorMessage);
        // Don't show toast for retry errors - user already knows there's an issue
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  };

  // Fetch notifications
  useEffect(() => {
    if (activeTab === "notifications") {
      const fetchNotifications = async () => {
        setLoadingNotifications(true);
        try {
          const res = await axios.get(`${BASE_URL}auth/notifications`, {
            headers: { Authorization: `Bearer ${token}` },
          });
          setNotifications(res.data.notifications || []);
        } catch (err) {
          console.error("Failed to load notifications:", err);
          // Don't show toast for notification fetch errors
        } finally {
          setLoadingNotifications(false);
        }
      };
      fetchNotifications();
    }
    // eslint-disable-next-line
  }, [activeTab]);

  // Mark all notifications as read
  const handleMarkAllRead = async () => {
    if (markingRead) return;
    setMarkingRead(true);
    const { skipped } = await withInFlightGuard('notifications-mark-all-read', async () => {
      try {
        await axios.put(`${BASE_URL}auth/notifications/read`, {}, {
          headers: { Authorization: `Bearer ${token}` },
        });
        setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
        toast.success("All notifications marked as read");
      } catch (err) {
        toast.error("Failed to mark as read");
      }
    });
    setMarkingRead(false);
    if (skipped) return;
  };

  // Unread count for tab label
  const unreadCount = notifications.filter((n) => !n.read).length;

  // Settings form handlers
  const handleSettingsChange = (e) => {
    setSettingsForm({ ...settingsForm, [e.target.name]: e.target.value });
  };
  const handleSettingsSubmit = async (e) => {
    e.preventDefault();
    if (savingSettings) return;
    setSavingSettings(true);
    const { skipped } = await withInFlightGuard('profile-settings-update', async () => {
      try {
        const payload = { ...settingsForm };
        if (!payload.password) delete payload.password;
        await axios.put(
          `${BASE_URL}${Routes.USERPROFILE}`,
          payload,
          { headers: { Authorization: `Bearer ${token}` } }
        );
        toast.success("Profile updated successfully!");
      } catch (err) {
        toast.error(err.response?.data?.message || "Failed to update profile");
      }
    });
    setSavingSettings(false);
    if (skipped) return;
  };

  // Address form handlers
  const handleAddressChange = (e) => {
    setAddressForm({ ...addressForm, [e.target.name]: e.target.value });
  };
  const handleAddressSubmit = async (e) => {
    e.preventDefault();
    if (savingAddress) return;
    setSavingAddress(true);
    const { skipped } = await withInFlightGuard('profile-address-update', async () => {
      try {
        await axios.put(
          `${BASE_URL}auth/address`,
          {
            street: addressForm.street,
            city: addressForm.city,
            state: addressForm.province,
            postalCode: addressForm.postalCode,
            country: addressForm.country,
          },
          { headers: { Authorization: `Bearer ${token}` } }
        );
        toast.success("Address updated successfully!");
      } catch (err) {
        toast.error(err.response?.data?.message || "Failed to update address");
      }
    });
    setSavingAddress(false);
    if (skipped) return;
  };

  // Fetch order details by ID
  const fetchOrderDetails = async (orderId) => {
    setOrderDetailsLoading(true);
    try {
      const res = await axios.get(
        `${BASE_URL}${Routes.GETORDERBYID}/${orderId}`,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setOrderDetails(res.data.order);
    } catch (err) {
      toast.error("Failed to fetch order details");
    } finally {
      setOrderDetailsLoading(false);
    }
  };

  const closeOrderDetails = () => setOrderDetails(null);

  // Delete review
  const handleDeleteReview = async (reviewId) => {
    if (!window.confirm("Are you sure you want to delete this review?")) return;
    const { skipped } = await withInFlightGuard(`review-delete:${reviewId}`, async () => {
      try {
        await axios.delete(`${BASE_URL}${Routes.DELETEREVIEW}/${reviewId}`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        toast.success("Review deleted");
        setReviews((prev) => prev.filter((r) => r._id !== reviewId));
      } catch (err) {
        toast.error("Failed to delete review");
      }
    });
    if (skipped) return;
  };

  // Refresh wishlist data
  const refreshWishlist = async () => {
    try {
      const wishlistRes = await axios.get(
        `${BASE_URL}${Routes.GETWISHLIST}`,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      console.log("Refreshed wishlist data:", wishlistRes.data);
      const wishlistData = wishlistRes.data.wishlist?.items || [];
      setWishlist(wishlistData);
    } catch (err) {
      console.error("Error refreshing wishlist:", err);
      toast.error("Failed to refresh wishlist");
    }
  };

  // Remove item from wishlist
  const handleRemoveWishlist = async (productId) => {
    const { skipped } = await withInFlightGuard(`wishlist-remove:${productId}`, async () => {
      try {
        const response = await axios.delete(`${BASE_URL}${Routes.REMOVEFROMWISHLIST}/${productId}`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        console.log("Remove wishlist response:", response.data);
        
        toast.success("Removed from wishlist");
        await refreshWishlist();
      } catch (err) {
        console.error("Error removing from wishlist:", err);
        console.error("Error response:", err.response?.data);
        toast.error(err.response?.data?.message || "Failed to remove from wishlist");
      }
    });
    if (skipped) return;
  };

  // Handle profile image upload
  const handleProfileImageChange = async (e) => {
    const file = e.target.files[0];
    if (!file || uploadingImage) return;
    
    setUploadingImage(true);
    const { skipped } = await withInFlightGuard('profile-image-upload', async () => {
      try {
        const formData = new FormData();
        formData.append("image", file);
        
        const res = await axios.post(
          `${BASE_URL}auth/profile-image`,
          formData,
          {
            headers: {
              Authorization: `Bearer ${token}`,
              "Content-Type": "multipart/form-data",
            },
          }
        );
        if (res.data.success) {
          toast.success("Profile image updated!");
          setUser((prev) => {
            const updatedUser = { ...prev, profileImage: res.data.profileImage };
            return updatedUser;
          });
        } else {
          toast.error(res.data.message || "Failed to upload image");
        }
      } catch (err) {
        console.error("Profile image upload error:", err);
        toast.error(err.response?.data?.message || "Failed to upload image");
      }
    });
    setUploadingImage(false);
    if (skipped) return;
  };

  // Clear all wishlist items
  const handleClearWishlist = async () => {
    if (!window.confirm("Are you sure you want to clear all items from your wishlist?")) return;
    const { skipped } = await withInFlightGuard('wishlist-clear', async () => {
      try {
        await wishlistService.clearWishlist();
        setWishlist([]);
      } catch (err) {
        // Error is already handled by the service
      }
    });
    if (skipped) return;
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-96">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto"></div>
        <p className="ml-4 text-gray-600">Loading dashboard...</p>
      </div>
    );
  }
  if (error) {
    return (
      <div className="text-center mt-10">
        <p className="text-red-500">{error}</p>
        <button
          onClick={handleRetry}
          className="mt-4 px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
        >
          Retry
        </button>
      </div>
    );
  }
  return (
    <div className="max-w-7xl mx-auto p-4">
      <div className="flex flex-col md:flex-row gap-6">
        {/* Sidebar with Profile Info and Tabs */}
        <div className="md:w-1/4">
          <div className="bg-white rounded-lg shadow p-4 mb-6">
            {/* Profile Information */}
            <div className="flex flex-col items-center text-center py-4 mb-6 border-b border-gray-200">
              <div className="relative mb-4">
                <div className="w-20 h-20 rounded-full bg-gray-200 flex items-center justify-center text-2xl font-bold text-blue-600 overflow-hidden">
                  {user?.profileImage ? (
                    <img
                      src={IMAGE_BASE_URL + user.profileImage.replace(/^\//, '')}
                      alt="Profile"
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        console.error("Profile image failed to load:", e.target.src);
                        e.target.style.display = 'none';
                        e.target.nextSibling.style.display = 'flex';
                      }}
                      onLoad={() => {
                        console.log("Profile image loaded successfully:", user.profileImage);
                      }}
                    />
                  ) : null}
                  <div className={`w-full h-full flex items-center justify-center text-2xl font-bold text-blue-600 ${user?.profileImage ? 'hidden' : ''}`}>
                    {user?.username?.charAt(0).toUpperCase() || "U"}
                  </div>
                </div>
                <button
                  className="absolute bottom-0 right-0 bg-blue-600 text-white rounded-full p-1 hover:bg-blue-700"
                  onClick={() => fileInputRef.current.click()}
                  title="Change profile picture"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536M9 13l6-6m2 2a2.828 2.828 0 11-4-4 2.828 2.828 0 014 4z" />
                  </svg>
                </button>
                <input
                  type="file"
                  accept="image/*"
                  ref={fileInputRef}
                  style={{ display: "none" }}
                  onChange={handleProfileImageChange}
                />
              </div>
              <h2 className="text-lg font-semibold text-gray-800">
                {user?.username || authUser?.username || "Guest User"}
              </h2>
              <p className="text-gray-500 text-sm mt-1">
                {user?.email || authUser?.email || "guest@example.com"}
              </p>
            </div>

            {/* Navigation Tabs */}
            <h2 className="text-xl font-bold mb-4">My Account</h2>
            <ul className="space-y-2">
              {tabs.map((tab) => (
                <li key={tab.key}>
                  <button
                    className={`w-full text-left px-4 py-2 rounded transition font-medium ${
                      activeTab === tab.key
                        ? "bg-blue-600 text-white"
                        : "bg-gray-100 text-gray-800 hover:bg-blue-50"
                    }`}
                    onClick={() => setActiveTab(tab.key)}
                  >
                    {tab.label}
                    {tab.key === "notifications" && unreadCount > 0 && (
                      <span className="ml-2 inline-block bg-red-500 text-white text-xs rounded-full px-2 py-0.5">{unreadCount}</span>
                    )}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Main Content */}
        <div className="flex-1 bg-white rounded-lg shadow p-6 min-h-[400px]">
          {activeTab === "dashboard" && (
            <div>
              <h2 className="text-2xl font-bold mb-6">Welcome, {user?.username}!</h2>
              
              {/* User Stats Cards */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                <div className="bg-blue-50 rounded-lg p-6 text-center">
                  <div className="text-3xl font-bold text-blue-600">{orders.length}</div>
                  <div className="text-gray-700 mt-2">Orders</div>
                </div>
                <div className="bg-green-50 rounded-lg p-6 text-center">
                  <div className="text-3xl font-bold text-green-600">{wishlist.length}</div>
                  <div className="text-gray-700 mt-2">Wishlist Items</div>
                </div>
                <div className="bg-yellow-50 rounded-lg p-6 text-center">
                  <div className="text-3xl font-bold text-yellow-600">{reviews.length}</div>
                  <div className="text-gray-700 mt-2">Reviews</div>
                </div>
              </div>

              {/* User Profile Card */}
              <div className="bg-gray-50 rounded-lg p-6 flex items-center gap-6 mb-8">
                <div className="w-20 h-20 rounded-full bg-gray-200 flex items-center justify-center text-3xl font-bold text-blue-600">
                  {user?.username?.charAt(0).toUpperCase()}
                </div>
                <div>
                  <p className="text-lg font-semibold">{user?.username}</p>
                  <p className="text-gray-600">{user?.email}</p>
                  <p className="text-gray-600">{user?.phone || "No phone provided"}</p>
                  <p className="text-gray-600">Joined: {new Date(user?.createdAt).toLocaleDateString()}</p>
                </div>
              </div>

              {/* User Activity Chart */}
              {orders.length > 0 && (
                <div className="bg-white border rounded-lg p-6 mb-8">
                  <h3 className="text-xl font-semibold mb-4">Your Order History</h3>
                  <div className="h-64">
                    <SalesTrendChart period="30d" height={250} />
                  </div>
                </div>
              )}

              {/* Recent Activity Summary */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-white border rounded-lg p-6">
                  <h3 className="text-lg font-semibold mb-4">Recent Orders</h3>
                  {orders.slice(0, 3).map((order) => (
                    <div key={order._id} className="flex justify-between items-center py-2 border-b last:border-b-0">
                      <div>
                        <p className="font-medium">Order #{order._id.slice(-6)}</p>
                        <p className="text-sm text-gray-600">{new Date(order.createdAt).toLocaleDateString()}</p>
                      </div>
                      <div className="text-right">
                        <p className="font-medium">$ {(order.total ?? 0).toFixed(2)}</p>
                        <p className="text-sm text-gray-600 capitalize">{order.status}</p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="bg-white border rounded-lg p-6">
                  <h3 className="text-lg font-semibold mb-4">Recent Reviews</h3>
                  {reviews.slice(0, 3).map((review) => (
                    <div key={review._id} className="py-2 border-b last:border-b-0">
                      <div className="flex justify-between items-start">
                        <div>
                          <p className="font-medium">{review.product?.title}</p>
                          <p className="text-sm text-gray-600">{review.title}</p>
                        </div>
                        <div className="flex text-yellow-400">
                          {[...Array(5)].map((_, i) => (
                            <span key={i} className={i < review.rating ? "text-yellow-400" : "text-gray-300"}>
                              ★
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
          {activeTab === "profile" && user && (
            <div>
              <h2 className="text-2xl font-bold mb-4">Profile Information</h2>
              <div className="flex flex-col md:flex-row gap-6 items-center">
                <div className="w-24 h-24 rounded-full bg-gray-200 flex items-center justify-center text-3xl font-bold text-blue-600 overflow-hidden relative group">
                  {user.profileImage ? (
                    <img
                      src={user.profileImage.startsWith("/uploads/") ? IMAGE_BASE_URL + user.profileImage : user.profileImage}
                      alt="Profile"
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    user.username?.charAt(0).toUpperCase()
                  )}
                  <label className="absolute bottom-0 left-0 right-0 bg-black bg-opacity-60 text-white text-xs text-center py-1 cursor-pointer opacity-0 group-hover:opacity-100 transition-opacity">
                    {uploadingImage ? "Uploading..." : "Change"}
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={handleProfileImageChange}
                      disabled={uploadingImage}
                    />
                  </label>
                </div>
                <div>
                  <p className="text-lg font-semibold">{user.username}</p>
                  <p className="text-gray-600">{user.email}</p>
                  <p className="text-gray-600">{user.phone || "No phone provided"}</p>
                  <p className="text-gray-600">Joined: {new Date(user.createdAt).toLocaleDateString()}</p>
                </div>
              </div>
            </div>
          )}
          {activeTab === "orders" && (
            <div>
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-2xl font-bold">My Orders</h2>
                <Link
                  to="/order-management"
                  className="flex items-center px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
                >
                  <FaListAlt className="mr-2" />
                  Manage Orders
                </Link>
              </div>
              {orders.length === 0 ? (
                <p className="text-gray-600">No orders found.</p>
              ) : (
                <div className="overflow-x-auto">
                  <table className="min-w-full border">
                    <thead>
                      <tr className="bg-gray-100">
                        <th className="px-4 py-2">Order ID</th>
                        <th className="px-4 py-2">Date</th>
                        <th className="px-4 py-2">Total</th>
                        <th className="px-4 py-2">Status</th>
                        <th className="px-4 py-2">Items</th>
                        <th className="px-4 py-2">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {orders.map((order) => (
                        <tr key={order._id} className="border-t">
                          <td className="px-4 py-2 text-blue-600 font-mono">{order._id.slice(-6)}</td>
                          <td className="px-4 py-2">{new Date(order.createdAt).toLocaleDateString()}</td>
                          <td className="px-4 py-2">$ {(order.total ?? 0).toFixed(2)}</td>
                          <td className="px-4 py-2 capitalize">{order.status}</td>
                          <td className="px-4 py-2">{order.items.length}</td>
                          <td className="px-4 py-2">
                            <button
                              className="px-3 py-1 bg-blue-500 text-white rounded hover:bg-blue-700 text-sm"
                              onClick={() => fetchOrderDetails(order._id)}
                            >
                              View
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
              {/* Order Details Modal */}
              {orderDetails && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-40">
                  <div className="bg-white rounded-lg shadow-lg max-w-2xl w-full p-6 relative">
                    <button
                      className="absolute top-2 right-2 text-gray-500 hover:text-gray-800 text-xl"
                      onClick={closeOrderDetails}
                    >
                      &times;
                    </button>
                    {orderDetailsLoading ? (
                      <div className="flex justify-center items-center h-40">
                        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto"></div>
                        <p className="ml-4 text-gray-600">Loading order details...</p>
                      </div>
                    ) : (
                      <div>
                        <h3 className="text-xl font-bold mb-4">Order #{orderDetails._id.slice(-6)}</h3>
                        <div className="mb-4">
                          <span className="font-semibold">Status:</span> <span className="capitalize">{orderDetails.status}</span>
                          <span className="ml-6 font-semibold">Date:</span> {new Date(orderDetails.createdAt).toLocaleDateString()}
                        </div>
                        <div className="mb-4">
                          <span className="font-semibold">Total:</span> $ {(orderDetails.total ?? 0).toFixed(2)}
                        </div>
                        <div className="mb-4">
                          <span className="font-semibold">Shipping Address:</span>
                          <div className="ml-4 text-gray-700">
                            {orderDetails.shippingAddress?.firstName} {orderDetails.shippingAddress?.lastName},<br />
                            {orderDetails.shippingAddress?.address},<br />
                            {orderDetails.shippingAddress?.city}, {orderDetails.shippingAddress?.state}, {orderDetails.shippingAddress?.country} - {orderDetails.shippingAddress?.postalCode}
                          </div>
                        </div>
                        <div className="mb-4">
                          <span className="font-semibold">Payment:</span> {orderDetails.paymentInfo?.method} ({orderDetails.paymentInfo?.status})
                        </div>
                        <div>
                          <span className="font-semibold">Items:</span>
                          <ul className="mt-2 space-y-2">
                            {orderDetails.items.map((item, idx) => (
                              <li key={idx} className="border rounded p-2 flex gap-4 items-center">
                                <img
                                  src={
                                    item.product?.images?.[0]?.url 
                                      ? resolveProductImage(item.product?.images?.[0]) 
                                      : "/placeholder-image.jpg"
                                  }
                                  alt={item.product?.title}
                                  className="w-12 h-12 object-cover rounded"
                                />
                                <div>
                                  <p className="font-semibold">{item.product?.title}</p>
                                  <p className="text-gray-600 text-sm">Qty: {item.quantity}</p>
                                  <p className="text-gray-600 text-sm">Price: $ {item.price}</p>
                                  {item.selectedColor && <p className="text-gray-600 text-sm">Color: {item.selectedColor}</p>}
                                  {item.selectedSize && <p className="text-gray-600 text-sm">Size: {item.selectedSize}</p>}
                                </div>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          )}
          {activeTab === "wishlist" && (
            <div>
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-2xl font-bold">My Wishlist</h2>
                <div className="flex gap-2">
                  <button
                    onClick={refreshWishlist}
                    className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 text-sm font-medium flex items-center gap-2"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                    </svg>
                    Refresh
                  </button>
                  {wishlist.length > 0 && (
                    <button
                      onClick={handleClearWishlist}
                      className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700 text-sm font-medium"
                    >
                      Clear All
                    </button>
                  )}
                </div>
              </div>
              {wishlist.length === 0 ? (
                <div className="text-center py-8">
                  <p className="text-gray-600 text-lg">No items in wishlist.</p>
                  <p className="text-gray-500 text-sm mt-2">Start adding products to your wishlist!</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {wishlist.map((item, index) => {
                    // Handle different data structures
                    const product = item.product || item;
                    const productId = product?._id || item?._id || `item-${index}`;
                    const productTitle = product?.title || "Unknown Product";
                    const productPrice = product?.price || 0;
                    const productImage = product?.images?.[0]?.url || product?.imagePath || null;
                    
                    // Skip items without valid product data
                    if (!product || !product._id) {
                      console.warn("Invalid wishlist item:", item);
                      return null;
                    }
                    
                    return (
                      <div key={productId} className="border rounded-lg p-4 hover:shadow-md transition-shadow">
                        <div className="flex flex-col h-full">
                          <img
                            src={
                              productImage 
                                ? resolveProductImageUrl(productImage) 
                                : "/placeholder-image.jpg"
                            }
                            alt={productTitle}
                            className="w-full h-32 object-cover rounded mb-3"
                            onError={(e) => {
                              e.target.src = "/placeholder-image.jpg";
                            }}
                          />
                          <div className="flex-1">
                            <h3 className="font-semibold text-gray-900 mb-2 line-clamp-2">
                              {productTitle}
                            </h3>
                            <p className="text-blue-600 font-bold mb-3">
                              $ {productPrice.toFixed(2)}
                            </p>
                          </div>
                          <div className="flex gap-2">
                            <button
                              className="flex-1 px-3 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 text-sm font-medium"
                              onClick={() => window.open(`/productDetails/${productId}`, '_blank')}
                            >
                              View Details
                            </button>
                            <button
                              className="px-3 py-2 bg-red-500 text-white rounded hover:bg-red-700 text-sm font-medium"
                              onClick={() => handleRemoveWishlist(productId)}
                            >
                              Remove
                            </button>
                          </div>
                        </div>
                      </div>
                    );
                  }).filter(Boolean)}
                </div>
              )}
            </div>
          )}
          {activeTab === "reviews" && (
            <div>
              <h2 className="text-2xl font-bold mb-4">My Reviews</h2>
              {reviews.length === 0 ? (
                <p className="text-gray-600">No reviews found.</p>
              ) : (
                <ul className="space-y-4">
                  {reviews.map((review) => (
                    <li key={review._id} className="border rounded-lg p-4">
                      <div className="flex items-center gap-4 mb-2">
                        <img
                          src={
                            review.product?.images?.[0]?.url 
                              ? resolveProductImage(review.product?.images?.[0]) 
                              : "/placeholder-image.jpg"
                          }
                          alt={review.product?.title}
                          className="w-12 h-12 object-cover rounded"
                        />
                        <div>
                          <p className="font-semibold">{review.product?.title}</p>
                          <p className="text-gray-600 text-sm">{new Date(review.createdAt).toLocaleDateString()}</p>
                        </div>
                        <button
                          className="ml-auto px-3 py-1 bg-red-500 text-white rounded hover:bg-red-700 text-sm"
                          onClick={() => handleDeleteReview(review._id)}
                        >
                          Delete
                        </button>
                      </div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-yellow-500 font-bold">{"★".repeat(review.rating)}</span>
                        <span className="text-gray-600 ml-2 font-semibold">{review.title}</span>
                      </div>
                      <p className="text-gray-700">{review.comment}</p>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          )}
          {activeTab === "address" && (
            <div>
              <h2 className="text-2xl font-bold mb-4">My Address</h2>
              <form onSubmit={handleAddressSubmit} className="space-y-4 max-w-lg">
                <div>
                  <label className="block text-sm font-medium mb-1">Street</label>
                  <input
                    type="text"
                    name="street"
                    value={addressForm.street}
                    onChange={handleAddressChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-1">City</label>
                    <input
                      type="text"
                      name="city"
                      value={addressForm.city}
                      onChange={handleAddressChange}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1">Province</label>
                    <input
                      type="text"
                      name="province"
                      value={addressForm.province}
                      onChange={handleAddressChange}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                    />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-1">Postal Code</label>
                    <input
                      type="text"
                      name="postalCode"
                      value={addressForm.postalCode}
                      onChange={handleAddressChange}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1">Country</label>
                    <input
                      type="text"
                      name="country"
                      value={addressForm.country}
                      onChange={handleAddressChange}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                    />
                  </div>
                </div>
                <button
                  type="submit"
                  className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50"
                  disabled={savingAddress}
                >
                  {savingAddress ? "Saving..." : "Save Address"}
                </button>
              </form>
            </div>
          )}
          {activeTab === "notifications" && (
            <div>
              <h2 className="text-2xl font-bold mb-4">Notifications</h2>
              <div className="mb-4 flex justify-between items-center">
                <span className="text-gray-600">{notifications.length} total</span>
                <button
                  className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 text-sm disabled:opacity-50"
                  onClick={handleMarkAllRead}
                  disabled={markingRead || notifications.length === 0 || unreadCount === 0}
                >
                  {markingRead ? "Marking..." : "Mark all as read"}
                </button>
              </div>
              {loadingNotifications ? (
                <div className="flex justify-center items-center h-32">
                  <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto"></div>
                  <p className="ml-4 text-gray-600">Loading notifications...</p>
                </div>
              ) : notifications.length === 0 ? (
                <p className="text-gray-600">No notifications.</p>
              ) : (
                <ul className="space-y-3">
                  {notifications.map((n, idx) => (
                    <li key={idx} className={`p-4 rounded border ${n.read ? "bg-gray-50" : "bg-yellow-50 border-yellow-300"}`}>
                      <div className="flex justify-between items-center">
                        <span className="font-medium">{n.message}</span>
                        <span className="text-xs text-gray-500 ml-2">{new Date(n.date).toLocaleDateString()}</span>
                      </div>
                      <div className="text-xs text-gray-500 mt-1">{n.type}</div>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          )}
          {activeTab === "settings" && (
            <div>
              <h2 className="text-2xl font-bold mb-4">Account Settings</h2>
              <form onSubmit={handleSettingsSubmit} className="space-y-4 max-w-lg">
                <div>
                  <label className="block text-sm font-medium mb-1">Username</label>
                  <input
                    type="text"
                    name="username"
                    value={settingsForm.username}
                    onChange={handleSettingsChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Email</label>
                  <input
                    type="email"
                    name="email"
                    value={settingsForm.email}
                    onChange={handleSettingsChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Phone</label>
                  <input
                    type="text"
                    name="phone"
                    value={settingsForm.phone}
                    onChange={handleSettingsChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Password</label>
                  <input
                    type="password"
                    name="password"
                    value={settingsForm.password}
                    onChange={handleSettingsChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                    placeholder="Leave blank to keep current password"
                  />
                </div>
                <button
                  type="submit"
                  className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50"
                  disabled={savingSettings}
                >
                  {savingSettings ? "Saving..." : "Save Changes"}
                </button>
              </form>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default UserDashboard;