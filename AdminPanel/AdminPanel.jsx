import { useNavigate, useLocation } from "react-router-dom";
import {
  Package,
  BarChart3,
  ShoppingCart,
  TrendingUp,
  MessageSquare,
  Settings,
  Tag,
  Users,
  Megaphone,
} from "lucide-react";

const AdminPanel = ({ children }) => {
  const navigate = useNavigate();
  const location = useLocation();

  const tabs = [
    {
      id: "dashboard",
      label: "Dashboard",
      icon: BarChart3,
      path: "/DashboardOverview",
    },
    {
      id: "products",
      label: "Product Management",
      icon: Package,
      path: "/ProductManagement",
    },
    {
      id: "orders",
      label: "Order Management",
      icon: ShoppingCart,
      path: "/OrderManagement",
    },
    {
      id: "sales",
      label: "Sales Analytics",
      icon: TrendingUp,
      path: "/OrdersOverview",
    },
    {
      id: "users",
      label: "Users Management",
      icon: Users,
      path: "/UsersManagement",
    },
    {
      id: "marketing",
      label: "Marketing Dashboard",
      icon: Megaphone,
      path: "/MarketingDashboard",
    },
    {
      id: "promocodes",
      label: "Promo Codes",
      icon: Tag,
      path: "/PromoCodeManagement",
    },
    {
      id: "feedback",
      label: "Feedback Management",
      icon: MessageSquare,
      path: "/ManageFeedback",
    },
    {
      id: "settings",
      label: "System Settings",
      icon: Settings,
      path: "/SystemSettings",
    },
  ];

  return (
    <div className="flex min-h-screen">
      {/* Sidebar */}
      <aside className="w-64 bg-white shadow-md p-4">
        <h1 className="text-2xl font-bold text-gray-800 mb-6">Admin Panel</h1>
        <nav className="space-y-2">
          {tabs.map((tab) => {
            const IconComponent = tab.icon;
            const isActive = location.pathname === tab.path;

            return (
              <button
                key={tab.id}
                onClick={() => navigate(tab.path)}
                className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg text-left transition-colors ${
                  isActive
                    ? "bg-blue-500 text-white"
                    : "hover:bg-gray-100 text-gray-800"
                }`}
              >
                <IconComponent className="h-5 w-5" />
                <span className="text-sm font-medium">{tab.label}</span>
              </button>
            );
          })}
        </nav>
      </aside>

      {/* Page Content */}
      <main className="flex-1 p-6 bg-gray-50">{children}</main>
    </div>
  );
};

export default AdminPanel;
