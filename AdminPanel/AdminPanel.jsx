import { useState, useEffect } from "react";
import { useNavigate, useLocation, Link } from "react-router-dom";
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
  Menu,
  X,
  ExternalLink,
} from "lucide-react";
import ThemeToggle from "../src/component/NavBar/ThemeToggle";

const AdminPanel = ({ children }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    setSidebarOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (!sidebarOpen) return;

    const handleEscape = (event) => {
      if (event.key === "Escape") setSidebarOpen(false);
    };

    document.addEventListener("keydown", handleEscape);
    return () => document.removeEventListener("keydown", handleEscape);
  }, [sidebarOpen]);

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

  const handleNavigate = (path) => {
    navigate(path);
    setSidebarOpen(false);
  };

  return (
    <div className="flex min-h-screen">
      {/* Mobile backdrop */}
      {sidebarOpen && (
        <button
          type="button"
          aria-label="Close navigation menu"
          className="fixed inset-0 z-40 bg-black/50 md:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar — off-canvas on mobile, docked with divider on md+ */}
      <aside
        className={`fixed md:static inset-y-0 left-0 z-50 flex w-64 max-w-[85vw] shrink-0 flex-col min-w-0 bg-white dark:bg-gray-900 p-4 shadow-lg md:shadow-none md:border-r md:border-sem-border-default md:dark:border-sem-border-default-dark transform transition-transform duration-200 ease-in-out ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"
        }`}
      >
        <div className="mb-4 flex items-center justify-between gap-2">
          <h1 className="text-2xl font-bold text-gray-800 dark:text-gray-100">Admin Panel</h1>
          <button
            type="button"
            onClick={() => setSidebarOpen(false)}
            className="md:hidden rounded-lg p-2 text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800"
            aria-label="Close navigation menu"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="mb-4 relative z-10 min-w-0 w-full max-w-full">
          <p className="text-xs font-medium text-gray-500 dark:text-gray-400 mb-2">Theme</p>
          <ThemeToggle showLabels />
        </div>

        <Link
          to="/Shop"
          className="mb-4 flex items-center gap-2 rounded-lg border border-sem-border-default dark:border-sem-border-default-dark px-3 py-2 text-sm font-medium text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
        >
          <ExternalLink className="h-4 w-4 shrink-0" />
          <span>Back to Website</span>
        </Link>

        <nav className="space-y-2 flex-1 overflow-y-auto">
          {tabs.map((tab) => {
            const IconComponent = tab.icon;
            const isActive = location.pathname === tab.path;

            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => handleNavigate(tab.path)}
                className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg text-left transition-colors ${
                  isActive
                    ? "bg-primary-500 text-white"
                    : "hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-800 dark:text-gray-200"
                }`}
              >
                <IconComponent className="h-5 w-5 shrink-0" />
                <span className="text-sm font-medium">{tab.label}</span>
              </button>
            );
          })}
        </nav>
      </aside>

      {/* Content column */}
      <div className="flex min-w-0 flex-1 flex-col min-h-screen">
        <header className="md:hidden sticky top-0 z-30 flex items-center gap-2 border-b border-sem-border-default dark:border-sem-border-default-dark bg-white dark:bg-gray-900 px-3 py-2.5">
          <button
            type="button"
            onClick={() => setSidebarOpen(true)}
            className="shrink-0 rounded-lg p-2 text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800"
            aria-label="Open navigation menu"
          >
            <Menu className="h-6 w-6" />
          </button>
          <h2 className="min-w-0 flex-1 truncate text-base font-semibold text-gray-900 dark:text-gray-100">
            Admin Panel
          </h2>
          <Link
            to="/Shop"
            className="shrink-0 flex items-center gap-1 rounded-lg px-2 py-1.5 text-xs font-medium text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
          >
            <ExternalLink className="h-3.5 w-3.5" />
            <span className="hidden min-[420px]:inline">Back to Website</span>
            <span className="min-[420px]:hidden">Website</span>
          </Link>
        </header>

        <main className="flex-1 min-w-0 p-4 md:p-6 bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100">
          {children}
        </main>
      </div>
    </div>
  );
};

export default AdminPanel;
