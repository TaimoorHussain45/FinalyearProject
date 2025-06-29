import { useState } from "react";
import {
  Package,
  Users,
  BarChart3,
  Settings,
  ShoppingCart,
  MessageSquare,
  TrendingUp,
} from "lucide-react";
import { ProductManagement } from "./ProductManagement";

import { OrdersOverview } from "./OrdersOverview";
import { UsersOverview } from "./UsersOverview";
import { DashboardOverview } from "./DashboardOverview";

export const AdminPanel = () => {
  const [activeTab, setActiveTab] = useState("dashboard");

  const tabs = [
    { id: "dashboard", label: "Dashboard", icon: BarChart3 },
    { id: "products", label: "Product Management", icon: Package },
    { id: "users", label: "User Management", icon: Users },
    { id: "orders", label: "Order Management", icon: ShoppingCart },
    { id: "sales", label: "Sales Analytics", icon: TrendingUp },
    { id: "feedback", label: "Feedback Management", icon: MessageSquare },
    { id: "settings", label: "System Settings", icon: Settings },
  ];

  const renderContent = () => {
    switch (activeTab) {
      case "dashboard":
        return <DashboardOverview onNavigate={setActiveTab} />;
      case "products":
        return <ProductManagement />;
      case "users":
        return <UsersOverview />;
      case "orders":
        return <OrdersOverview />;
      case "sales":
        return <SalesAnalytics />;
      case "feedback":
        return <manageFeedback />;

      default:
        return null;
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          Admin Dashboard
        </h1>
        <p className="text-gray-600">
          Complete store management and analytics platform
        </p>
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        <div className="lg:w-64">
          <nav className="space-y-2">
            {tabs.map((tab) => {
              const IconComponent = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg text-left transition-colors ${
                    activeTab === tab.id
                      ? "bg-blue-50 text-blue-700 border border-blue-200"
                      : "hover:bg-gray-50 text-gray-700"
                  }`}
                >
                  <IconComponent className="h-5 w-5" />
                  <span className="text-sm font-medium">{tab.label}</span>
                </button>
              );
            })}
          </nav>
        </div>

        <div className="flex-1">{renderContent()}</div>
      </div>
    </div>
  );
};
