import React from "react";
import { FaDashcube, FaHeart, FaShoppingBag } from "react-icons/fa";
import { FaLocationDot } from "react-icons/fa6";
import { CiLogin } from "react-icons/ci";
import { RiUserSettingsFill } from "react-icons/ri";
import { MdOutlinePayment } from "react-icons/md";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useCart } from "../../Context/CartContext";
import defaultAvatar from "/Images/profilePicture.jpeg"; // Import default avatar

const ProfileSidebar = ({ sidebarOpen, setSidebarOpen }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const { userProfile, clearCart } = useCart();

  const navItems = [
    {
      id: "dashboard",
      icon: <FaDashcube className="text-lg" />,
      label: "Dashboard",
      path: "/dashboard",
    },
    {
      id: "orders",
      icon: <FaShoppingBag className="text-lg" />,
      label: "Orders",
      path: "/orders",
    },
    {
      id: "wishlist",
      icon: <FaHeart className="text-lg" />,
      label: "Wishlist",
      path: "/wishlist",
    },
    {
      id: "settings",
      icon: <RiUserSettingsFill className="text-lg" />,
      label: "Settings",
      path: "/settings",
    },
    {
      id: "payments",
      icon: <MdOutlinePayment className="text-lg" />,
      label: "Payments",
      path: "/payments",
    },
    {
      id: "address",
      icon: <FaLocationDot className="text-lg" />,
      label: "Addresses",
      path: "/address",
    },
  ];

  const handleLogout = () => {
    // Clear user session
    localStorage.removeItem("token");
    // Clear cart
    clearCart();
    // Redirect to login
    navigate("/login");
    // Close sidebar if open
    setSidebarOpen(false);
  };

  return (
    <div className="p-4 h-full flex flex-col bg-white border-r border-gray-200">
      {/* Profile Info */}
      <div className="flex flex-col items-center text-center py-4 mb-4">
        <div className="relative mb-4">
          <img
            src={userProfile?.avatar || defaultAvatar}
            alt="User Avatar"
            className="w-16 h-16 rounded-full border-2 border-blue-500 object-cover"
            onError={(e) => {
              e.target.src = defaultAvatar;
            }}
          />
        </div>

        <h2 className="text-lg font-semibold text-gray-800">
          {userProfile?.name || "Guest User"}
        </h2>
        <p className="text-gray-500 text-xs mt-1">
          {userProfile?.email || "guest@example.com"}
        </p>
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
      {userProfile && (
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
