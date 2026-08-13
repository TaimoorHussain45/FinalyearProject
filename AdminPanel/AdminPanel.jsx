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
import ThemeToggle from "../src/component/NavBar/ThemeToggle";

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
    <div className="flex flex-col md:flex-row min-h-screen">
      {/* Sidebar */}
      <aside className="w-full md:w-64 shrink-0 bg-white dark:bg-gray-900 shadow-md p-4 flex flex-col min-w-0">
        <h1 className="text-2xl font-bold text-gray-800 dark:text-gray-100 mb-4">Admin Panel</h1>
        <div className="mb-6 relative z-10 min-w-0 w-full max-w-full">
          <p className="text-xs font-medium text-gray-500 dark:text-gray-400 mb-2">Theme</p>
          <ThemeToggle showLabels />
        </div>
        <nav className="space-y-2 flex-1">
          {tabs.map((tab) => {
            const IconComponent = tab.icon;
            const isActive = location.pathname === tab.path;

            return (
              <button
                key={tab.id}
                onClick={() => navigate(tab.path)}
                className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg text-left transition-colors ${
                  isActive
                    ? "bg-primary-500 text-white"
                    : "hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-800 dark:text-gray-200"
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
      <main className="flex-1 min-w-0 p-4 md:p-6 bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100">{children}</main>
    </div>
  );
};

export default AdminPanel;
