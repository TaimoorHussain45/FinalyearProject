import React from "react";
import { FaTachometerAlt, FaHeart, FaShoppingBag, FaStar } from "react-icons/fa";
import { CiLogin } from "react-icons/ci";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useCart } from "../../Context/CartContext";
import { useAuth } from "../../Context/AuthContext";
import defaultAvatar from "/Images/profilePicture.jpeg"; // Import default avatar
import { IMAGE_BASE_URL } from "../../constant/api";
import { useRef } from "react";

const ProfileSidebar = ({ sidebarOpen, setSidebarOpen }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const { clearCart } = useCart();
  const { user, logout } = useAuth();
  const userRole = user?.role;
  const fileInputRef = useRef();

  const navItems = [
    {
      id: "dashboard",
      icon: <FaTachometerAlt className="text-lg" />,
      label: userRole === 'admin' ? "Admin Dashboard" : "Dashboard",
      path: userRole === 'admin' ? "/DashboardOverview" : "/DashboardSection",
    },
    {
      id: "orders",
      icon: <FaShoppingBag className="text-lg" />,
      label: "Orders",
      path: "/Orders",
    },
    {
      id: "wishlist",
      icon: <FaHeart className="text-lg" />,
      label: "Wishlist",
      path: "/Wishlist",
    },
    {
      id: "reviews",
      icon: <FaStar className="text-lg" />,
      label: "Reviews",
      path: "/Reviews",
    },
  ];

  const handleLogout = () => {
    // Use the logout function from context
    logout();
    // Redirect to login
    navigate("/SignIn");
    // Close sidebar if open
    setSidebarOpen(false);
  };

  const handleImageChange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    // Optionally: show a loading state here
    const formData = new FormData();
    formData.append("profileImage", file);
    try {
      const token = localStorage.getItem("token");
      await fetch("/api/user/profile-image", {
        method: "POST",
        headers: { Authorization: `Bearer ${token}` },
        body: formData,
      });
      // Refetch user profile after upload
      if (typeof window !== 'undefined' && window.location) {
        window.location.reload(); // Quick fix: reload to update avatar
      }
    } catch (err) {
      alert("Failed to update profile image.");
    }
  };

  return (
    <div className="p-4 h-full flex flex-col bg-white border-r border-gray-200">
      {/* Profile Info */}
      <div className="flex flex-col items-center text-center py-4 mb-4">
        <div className="relative mb-4">
          <img
            src={user?.profileImage ? `${IMAGE_BASE_URL}${user.profileImage}` : defaultAvatar}
            alt="User Avatar"
            className="w-16 h-16 rounded-full border-2 border-blue-500 object-cover"
            onError={(e) => {
              e.target.src = defaultAvatar;
            }}
          />
          <button
            className="absolute bottom-0 right-0 bg-blue-600 text-white rounded-full p-1 hover:bg-blue-700"
            onClick={() => fileInputRef.current.click()}
            title="Change profile picture"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536M9 13l6-6m2 2a2.828 2.828 0 11-4-4 2.828 2.828 0 014 4z" />
            </svg>
          </button>
          <input
            type="file"
            accept="image/*"
            ref={fileInputRef}
            style={{ display: "none" }}
            onChange={handleImageChange}
          />
        </div>

        <h2 className="text-lg font-semibold text-gray-800">
          {user?.username || "Guest User"}
        </h2>
        <p className="text-gray-500 text-xs mt-1">
          {user?.email || "guest@example.com"}
        </p>
        {userRole && (
          <p className="text-xs mt-1">
            <span className={`px-2 py-1 rounded-full text-white ${
              userRole === 'admin' ? 'bg-red-500' : 'bg-blue-500'
            }`}>
              {userRole === 'admin' ? 'Administrator' : 'User'}
            </span>
          </p>
        )}
      </div>

      {/* Navigation Links */}
      <nav className="flex-1">
        <ul className="space-y-1">
          {navItems.map((item) => (
            <li key={item.id}>
              <Link
                to={item.path}
                onClick={() => setSidebarOpen(false)}
                className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                  location.pathname.startsWith(item.path)
                    ? "bg-blue-50 text-blue-600 font-medium"
                    : "text-gray-700 hover:bg-gray-100"
                }`}
              >
                {item.icon}
                <span>{item.label}</span>
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      {/* Logout Button */}
      {user && (
        <button
          onClick={handleLogout}
          className="flex items-center gap-3 px-4 py-3 text-gray-700 hover:bg-gray-100 rounded-lg mt-auto mb-4 w-full"
        >
          <CiLogin className="text-lg" />
          <span>Log out</span>
        </button>
      )}
    </div>
  );
};

export default ProfileSidebar;
