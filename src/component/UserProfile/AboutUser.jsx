import React, { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import MobileTabs from "./MobileTabs";
import DashboardSection from "./DashboardSection";
import Orders from "./Orders";
import Reviews from "./Reviews";
import Wishlist from "./Wishlist";

function AboutUser() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      navigate("/SignIn");
    }
  }, [navigate]);

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  // Get current active tab based on location
  const getActiveTab = () => {
    if (location.pathname === "/DashboardSection") return "dashboard";
    if (location.pathname === "/Orders") return "orders";
    if (location.pathname === "/Wishlist") return "wishlist";
    if (location.pathname === "/Reviews") return "reviews";
    return "dashboard";
  };

  // Render content based on current route
  const renderContent = () => {
    switch (location.pathname) {
      case "/DashboardSection":
        return <DashboardSection />;
      case "/Orders":
        return <Orders />;
      case "/Wishlist":
        return <Wishlist />;
      case "/Reviews":
        return <Reviews />;
      default:
        return <DashboardSection />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Main Content - Full Width */}
      <div className="w-full">
        <div className="container mx-auto px-4 py-6">
          {/* Mobile Header */}
          <div className="lg:hidden flex items-center justify-between mb-4">
            <button
              onClick={toggleSidebar}
              className="p-2 rounded-md bg-gray-200 hover:bg-gray-300"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
            <h1 className="text-xl font-semibold">User Profile</h1>
            <div className="w-10"></div> {/* Spacer for centering */}
          </div>

          {/* Mobile tabs (hidden on desktop) */}
          <div className="lg:hidden mb-4">
            <MobileTabs activeTab={getActiveTab()} setActiveTab={(tab) => {
              switch(tab) {
                case 'dashboard': navigate('/DashboardSection'); break;
                case 'orders': navigate('/Orders'); break;
                case 'wishlist': navigate('/Wishlist'); break;
                case 'reviews': navigate('/Reviews'); break;
                default: navigate('/DashboardSection');
              }
            }} />
          </div>

          {/* Content */}
          {renderContent()}
        </div>
      </div>
    </div>
  );
}

export default AboutUser;
