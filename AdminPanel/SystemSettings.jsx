import { useState } from "react";
import {
  Settings,
  ShoppingBag,
  Shield,
  Database,
  Mail,
  Globe,
} from "react-feather";

const SystemSettings = () => {
  const [toasts, setToasts] = useState([]);
  const [settings, setSettings] = useState({
    storeName: "TechStore",
    contactEmail: "contact@techstore.com",
    currency: "USD",
    taxRate: "8.5",
    shippingRate: "9.99",
    requireAdminCode: true,
    twoFactorAuth: true,
    userSelfRegistration: false,
    maintenanceMode: false,
  });

  const showToast = (title, description) => {
    const id = Date.now();
    const newToast = { id, title, description };
    setToasts((prev) => [...prev, newToast]);

    setTimeout(() => {
      setToasts((prev) => prev.filter((toast) => toast.id !== id));
    }, 3000);
  };

  const handleSaveSettings = () => {
    showToast(
      "Settings Saved",
      "System settings have been updated successfully."
    );
  };

  return (
    <div className="space-y-6 p-6 max-w-7xl mx-auto">
      {/* Toast notifications */}
      <div className="fixed top-4 right-4 space-y-2 z-50">
        {toasts.map((toast) => (
          <div
            key={toast.id}
            className="p-4 bg-green-100 text-green-800 rounded-md shadow-lg"
          >
            <h3 className="font-bold">{toast.title}</h3>
            <p>{toast.description}</p>
          </div>
        ))}
      </div>

      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <Settings className="h-6 w-6 text-gray-600" />
          <h2 className="text-2xl font-bold">System Settings</h2>
        </div>
        <button
          onClick={handleSaveSettings}
          className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-md transition-colors"
        >
          Save All Changes
        </button>
      </div>

      {/* Store Configuration */}
      <div className="bg-white rounded-lg shadow-md border">
        <div className="p-6 border-b">
          <h3 className="text-lg font-semibold flex items-center gap-2">
            <ShoppingBag className="h-5 w-5" />
            Store Configuration
          </h3>
        </div>
        <div className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Store Name
              </label>
              <input
                type="text"
                className="w-full border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={settings.storeName}
                onChange={(e) =>
                  setSettings({ ...settings, storeName: e.target.value })
                }
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Contact Email
              </label>
              <input
                type="email"
                className="w-full border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={settings.contactEmail}
                onChange={(e) =>
                  setSettings({ ...settings, contactEmail: e.target.value })
                }
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Default Currency
              </label>
              <input
                type="text"
                className="w-full border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={settings.currency}
                onChange={(e) =>
                  setSettings({ ...settings, currency: e.target.value })
                }
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Tax Rate (%)
              </label>
              <input
                type="number"
                step="0.1"
                className="w-full border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={settings.taxRate}
                onChange={(e) =>
                  setSettings({ ...settings, taxRate: e.target.value })
                }
              />
            </div>
          </div>
        </div>
      </div>

      {/* E-commerce Settings */}
      <div className="bg-white rounded-lg shadow-md border">
        <div className="p-6 border-b">
          <h3 className="text-lg font-semibold flex items-center gap-2">
            <Globe className="h-5 w-5" />
            E-commerce Settings
          </h3>
        </div>
        <div className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Default Shipping Rate ($)
              </label>
              <input
                type="number"
                step="0.01"
                className="w-full border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={settings.shippingRate}
                onChange={(e) =>
                  setSettings({ ...settings, shippingRate: e.target.value })
                }
              />
            </div>
            <div className="flex items-center gap-2 pt-6">
              <input
                type="checkbox"
                id="maintenanceMode"
                checked={settings.maintenanceMode}
                onChange={(e) =>
                  setSettings({
                    ...settings,
                    maintenanceMode: e.target.checked,
                  })
                }
                className="rounded h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300"
              />
              <label
                htmlFor="maintenanceMode"
                className="text-sm font-medium text-gray-700"
              >
                Maintenance Mode
              </label>
            </div>
          </div>
        </div>
      </div>

      {/* Admin Management */}
      <div className="bg-white rounded-lg shadow-md border">
        <div className="p-6 border-b">
          <h3 className="text-lg font-semibold flex items-center gap-2">
            <Shield className="h-5 w-5" />
            Admin Management
          </h3>
        </div>
        <div className="p-6">
          <div className="space-y-4">
            <div className="flex justify-between items-center p-4 bg-red-50 rounded-lg border border-red-200">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center">
                  <Shield className="h-5 w-5 text-red-600" />
                </div>
                <div>
                  <span className="font-medium">admin@techstore.com</span>
                  <p className="text-sm text-gray-600">Primary Administrator</p>
                </div>
              </div>
              <span className="px-3 py-1 bg-red-100 text-red-800 rounded-full text-xs font-medium">
                Super Admin
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <button className="flex items-center gap-2 border border-gray-300 hover:bg-gray-50 px-4 py-2 rounded-md transition-colors">
                <Mail className="h-4 w-4" />
                Add New Admin
              </button>
              <button className="flex items-center gap-2 border border-gray-300 hover:bg-gray-50 px-4 py-2 rounded-md transition-colors">
                <Settings className="h-4 w-4" />
                Manage Permissions
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Security Settings */}
      <div className="bg-white rounded-lg shadow-md border">
        <div className="p-6 border-b">
          <h3 className="text-lg font-semibold flex items-center gap-2">
            <Shield className="h-5 w-5" />
            Security & Access Control
          </h3>
        </div>
        <div className="p-6">
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-3">
                <label className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={settings.requireAdminCode}
                    onChange={(e) =>
                      setSettings({
                        ...settings,
                        requireAdminCode: e.target.checked,
                      })
                    }
                    className="rounded h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300"
                  />
                  <span>Require admin code for registration</span>
                </label>
                <label className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={settings.twoFactorAuth}
                    onChange={(e) =>
                      setSettings({
                        ...settings,
                        twoFactorAuth: e.target.checked,
                      })
                    }
                    className="rounded h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300"
                  />
                  <span>Enable two-factor authentication</span>
                </label>
              </div>
              <div className="space-y-3">
                <label className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={settings.userSelfRegistration}
                    onChange={(e) =>
                      setSettings({
                        ...settings,
                        userSelfRegistration: e.target.checked,
                      })
                    }
                    className="rounded h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300"
                  />
                  <span>Allow user self-registration</span>
                </label>
              </div>
            </div>

            <div className="pt-4 border-t">
              <h4 className="font-medium mb-3">Current Security Codes</h4>
              <div className="bg-gray-50 p-4 rounded-lg">
                <p className="text-sm text-gray-600 mb-2">
                  Admin Access Code:{" "}
                  <span className="font-mono font-semibold">ADMIN2024</span>
                </p>
                <p className="text-sm text-gray-600">
                  Super Admin Key:{" "}
                  <span className="font-mono font-semibold">
                    SUPER_ADMIN_KEY_2024
                  </span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Database Settings */}
      <div className="bg-white rounded-lg shadow-md border">
        <div className="p-6 border-b">
          <h3 className="text-lg font-semibold flex items-center gap-2">
            <Database className="h-5 w-5" />
            Database & Backup
          </h3>
        </div>
        <div className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <button className="flex items-center gap-2 border border-gray-300 hover:bg-gray-50 px-4 py-2 rounded-md transition-colors">
              <Database className="h-4 w-4" />
              Backup Database
            </button>
            <button className="flex items-center gap-2 border border-gray-300 hover:bg-gray-50 px-4 py-2 rounded-md transition-colors">
              <Database className="h-4 w-4" />
              Export Data
            </button>
            <button className="flex items-center gap-2 border border-gray-300 hover:bg-gray-50 px-4 py-2 rounded-md transition-colors">
              <Settings className="h-4 w-4" />
              Database Stats
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SystemSettings;
