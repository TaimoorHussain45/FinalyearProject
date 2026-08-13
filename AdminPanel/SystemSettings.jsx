import { useState, useEffect } from "react";
import axios from "axios";
import {
  Settings,
  ShoppingBag,
  Shield,
  Database,
  Mail,
  Globe,
  Save,
  RefreshCw,
  AlertTriangle,
  CheckCircle,
} from "react-feather";
import { BASE_URL } from "../src/constant/api.js";
import { adminInput, adminCardHeader, adminSecondaryButton } from "./adminStyles";

const SystemSettings = () => {
  const [toasts, setToasts] = useState([]);
  const [settings, setSettings] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState(null);
  const [hasChanges, setHasChanges] = useState(false);
  const [originalSettings, setOriginalSettings] = useState(null);

  useEffect(() => {
    const fetchSettings = async () => {
      setLoading(true);
      setError(null);
      try {
        const token = localStorage.getItem("token");
        const res = await axios.get(`${BASE_URL}admin/settings`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        setSettings(res.data.settings);
        setOriginalSettings(res.data.settings);
      } catch (err) {
        console.error("Error fetching settings:", err);
        setError("Failed to fetch settings");
      } finally {
        setLoading(false);
      }
    };
    fetchSettings();
  }, []);

  const showToast = (title, description, type = "success") => {
    const id = Date.now();
    const newToast = { id, title, description, type };
    setToasts((prev) => [...prev, newToast]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((toast) => toast.id !== id));
    }, 4000);
  };

  const handleSettingChange = (key, value) => {
    setSettings(prev => ({ ...prev, [key]: value }));
    setHasChanges(true);
  };

  const handleResetSettings = () => {
    setSettings(originalSettings);
    setHasChanges(false);
    showToast("Settings Reset", "All changes have been reset to original values.", "info");
  };

  const handleSaveSettings = async () => {
    setSaving(true);
    try {
      const token = localStorage.getItem("token");
      const res = await axios.put(`${BASE_URL}admin/settings`, settings, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setSettings(res.data.settings);
      setOriginalSettings(res.data.settings);
      setHasChanges(false);
      showToast("Settings Saved", "System settings have been updated successfully.", "success");
    } catch (err) {
      console.error("Error saving settings:", err);
      showToast("Error", "Failed to save settings. Please try again.", "error");
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return <div className="p-8 text-center text-gray-600 dark:text-gray-400">Loading settings...</div>;
  }
  if (error) {
    return <div className="p-8 text-center text-red-500">{error}</div>;
  }
  if (!settings) return null;

  return (
    <div className="space-y-6 p-6 max-w-7xl mx-auto">
      {/* Toast notifications */}
      <div className="fixed top-4 right-4 space-y-2 z-50">
        {toasts.map((toast) => (
          <div
            key={toast.id}
            className={`p-4 rounded-md shadow-lg border-l-4 ${
              toast.type === "success" 
                ? "bg-green-50 dark:bg-green-900/30 text-green-800 dark:text-green-300 border-green-400" 
                : toast.type === "error"
                ? "bg-red-50 dark:bg-red-900/30 text-red-800 dark:text-red-300 border-red-400"
                : "bg-blue-50 dark:bg-blue-900/30 text-blue-800 dark:text-blue-300 border-blue-400"
            }`}
          >
            <div className="flex items-center gap-2">
              {toast.type === "success" ? (
                <CheckCircle className="h-5 w-5" />
              ) : toast.type === "error" ? (
                <AlertTriangle className="h-5 w-5" />
              ) : (
                <RefreshCw className="h-5 w-5" />
              )}
            <h3 className="font-bold">{toast.title}</h3>
            </div>
            <p className="mt-1">{toast.description}</p>
          </div>
        ))}
      </div>

      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <Settings className="h-6 w-6 text-gray-600 dark:text-gray-400" />
          <div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100">System Settings</h2>
            {hasChanges && (
              <p className="text-sm text-orange-600 dark:text-orange-400 flex items-center gap-1 mt-1">
                <AlertTriangle className="h-4 w-4" />
                You have unsaved changes
              </p>
            )}
          </div>
        </div>
        <div className="flex items-center gap-3">
          {hasChanges && (
            <button
              onClick={handleResetSettings}
              className="flex items-center gap-2 bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 text-gray-800 dark:text-gray-200 px-4 py-2 rounded-md transition-colors"
            >
              <RefreshCw className="h-4 w-4" />
              Reset
            </button>
          )}
        <button
          onClick={handleSaveSettings}
            className={`flex items-center gap-2 px-4 py-2 rounded-md transition-colors ${
              hasChanges 
                ? "bg-green-600 hover:bg-green-700 text-white" 
                : "bg-gray-300 dark:bg-gray-600 text-gray-500 dark:text-gray-400 cursor-not-allowed"
            }`}
            disabled={saving || !hasChanges}
        >
            <Save className="h-4 w-4" />
            {saving ? "Saving..." : "Save Changes"}
        </button>
        </div>
      </div>

      {/* Store Configuration */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md border border-sem-border-default dark:border-sem-border-default-dark">
        <div className="p-6 border-b border-sem-border-default dark:border-sem-border-default-dark">
          <h3 className="text-lg font-semibold flex items-center gap-2">
            <ShoppingBag className="h-5 w-5" />
            Store Configuration
          </h3>
        </div>
        <div className="p-6">
          <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
            Configure your store's basic information and business settings.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Store Name
              </label>
              <input
                type="text"
                className="w-full border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={settings.storeName}
                onChange={(e) => handleSettingChange('storeName', e.target.value)}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Contact Email
              </label>
              <input
                type="email"
                className="w-full border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={settings.contactEmail}
                onChange={(e) => handleSettingChange('contactEmail', e.target.value)}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Phone Number
              </label>
              <input
                type="text"
                className="w-full border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={settings.phoneNumber}
                onChange={(e) => handleSettingChange('phoneNumber', e.target.value)}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Default Currency
              </label>
              <input
                type="text"
                className="w-full border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={settings.currency}
                onChange={(e) => handleSettingChange('currency', e.target.value)}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Tax Rate (%)
              </label>
              <input
                type="number"
                step="0.1"
                className="w-full border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={settings.taxRate}
                onChange={(e) => handleSettingChange('taxRate', e.target.value)}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Business Type
              </label>
              <input
                type="text"
                className="w-full border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={settings.businessType}
                onChange={(e) => handleSettingChange('businessType', e.target.value)}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Business Information */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md border border-sem-border-default dark:border-sem-border-default-dark">
        <div className="p-6 border-b border-sem-border-default dark:border-sem-border-default-dark">
          <h3 className="text-lg font-semibold flex items-center gap-2">
            <ShoppingBag className="h-5 w-5" />
            Business Information
          </h3>
        </div>
        <div className="p-6">
          <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
            Manage your business details and statistics.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Founded Year
              </label>
              <input
                type="text"
                className="w-full border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={settings.foundedYear}
                onChange={(e) => handleSettingChange('foundedYear', e.target.value)}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Customer Count
              </label>
              <input
                type="text"
                className="w-full border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={settings.customerCount}
                onChange={(e) => handleSettingChange('customerCount', e.target.value)}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Product Count
              </label>
              <input
                type="text"
                className="w-full border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={settings.productCount}
                onChange={(e) => handleSettingChange('productCount', e.target.value)}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Support Hours
              </label>
              <input
                type="text"
                className="w-full border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={settings.supportHours}
                onChange={(e) => handleSettingChange('supportHours', e.target.value)}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Store Locations */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md border border-sem-border-default dark:border-sem-border-default-dark">
        <div className="p-6 border-b border-sem-border-default dark:border-sem-border-default-dark">
          <h3 className="text-lg font-semibold flex items-center gap-2">
            <Globe className="h-5 w-5" />
            Store Locations
          </h3>
        </div>
        <div className="p-6">
          <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
            Manage your physical store locations and addresses.
          </p>
          <div className="space-y-4">
            {settings.storeLocations && settings.storeLocations.map((location, index) => (
              <div key={index} className="flex items-center gap-3">
                <input
                  type="text"
                  className={`flex-1 ${adminInput}`}
                  value={location}
                  onChange={(e) => {
                    const newLocations = [...settings.storeLocations];
                    newLocations[index] = e.target.value;
                    handleSettingChange('storeLocations', newLocations);
                  }}
                />
                <button
                  onClick={() => {
                    const newLocations = settings.storeLocations.filter((_, i) => i !== index);
                    handleSettingChange('storeLocations', newLocations);
                  }}
                  className="px-3 py-2 text-red-600 hover:bg-red-50 rounded-md transition-colors"
                >
                  Remove
                </button>
              </div>
            ))}
            <button
              onClick={() => {
                const newLocations = [...(settings.storeLocations || []), 'New Store Location'];
                handleSettingChange('storeLocations', newLocations);
              }}
              className="w-full border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-md py-3 text-gray-600 dark:text-gray-400 hover:border-gray-400 hover:text-gray-700 dark:hover:text-gray-300 transition-colors"
            >
              + Add Store Location
            </button>
          </div>
        </div>
      </div>

      {/* E-commerce Settings */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md border border-sem-border-default dark:border-sem-border-default-dark">
        <div className="p-6 border-b border-sem-border-default dark:border-sem-border-default-dark">
          <h3 className="text-lg font-semibold flex items-center gap-2">
            <Globe className="h-5 w-5" />
            E-commerce Settings
          </h3>
        </div>
        <div className="p-6">
          <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
            Configure e-commerce specific settings and operational preferences.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Standard Shipping Rate (USD)
              </label>
              <input
                type="number"
                step="1"
                className="w-full border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={settings.shippingRate}
                onChange={(e) => handleSettingChange('shippingRate', e.target.value)}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Express Shipping Rate (USD)
              </label>
              <input
                type="number"
                step="1"
                className="w-full border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={settings.expressShippingRate}
                onChange={(e) => handleSettingChange('expressShippingRate', e.target.value)}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Same Day Shipping Rate (USD)
              </label>
              <input
                type="number"
                step="1"
                className="w-full border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={settings.sameDayShippingRate}
                onChange={(e) => handleSettingChange('sameDayShippingRate', e.target.value)}
              />
            </div>
            <div className="flex items-center gap-2 pt-6">
              <input
                type="checkbox"
                id="maintenanceMode"
                checked={settings.maintenanceMode}
                onChange={(e) => handleSettingChange('maintenanceMode', e.target.checked)}
                className="rounded h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 dark:border-gray-600"
              />
              <label htmlFor="maintenanceMode" className="text-sm font-medium text-gray-700 dark:text-gray-300">
                Maintenance Mode
              </label>
            </div>
          </div>
        </div>
      </div>

      {/* Admin Management */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md border border-sem-border-default dark:border-sem-border-default-dark">
        <div className="p-6 border-b border-sem-border-default dark:border-sem-border-default-dark">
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
                  <span className="font-medium">{settings.contactEmail}</span>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Primary Administrator</p>
                </div>
              </div>
              <span className="px-3 py-1 bg-red-100 dark:bg-red-900/40 text-red-800 dark:text-red-300 rounded-full text-xs font-medium">
                Super Admin
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <button className="flex items-center gap-2 border border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700 px-4 py-2 rounded-md transition-colors">
                <Mail className="h-4 w-4" />
                Add New Admin
              </button>
              <button className="flex items-center gap-2 border border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700 px-4 py-2 rounded-md transition-colors">
                <Settings className="h-4 w-4" />
                Manage Permissions
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Security Settings */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md border border-sem-border-default dark:border-sem-border-default-dark">
        <div className="p-6 border-b border-sem-border-default dark:border-sem-border-default-dark">
          <h3 className="text-lg font-semibold flex items-center gap-2">
            <Shield className="h-5 w-5" />
            Security & Access Control
          </h3>
        </div>
        <div className="p-6">
          <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
            Configure security settings and access control for your system.
          </p>
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-3">
                <label className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={settings.requireAdminCode}
                    onChange={(e) => handleSettingChange('requireAdminCode', e.target.checked)}
                    className="rounded h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 dark:border-gray-600"
                  />
                  <span>Require admin code for registration</span>
                </label>
                <label className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={settings.twoFactorAuth}
                    onChange={(e) => handleSettingChange('twoFactorAuth', e.target.checked)}
                    className="rounded h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 dark:border-gray-600"
                  />
                  <span>Enable two-factor authentication</span>
                </label>
              </div>
              <div className="space-y-3">
                <label className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={settings.userSelfRegistration}
                    onChange={(e) => handleSettingChange('userSelfRegistration', e.target.checked)}
                    className="rounded h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 dark:border-gray-600"
                  />
                  <span>Allow user self-registration</span>
                </label>
              </div>
            </div>

            <div className="pt-4 border-t">
              <h4 className="font-medium mb-3">Current Security Codes</h4>
              <div className="bg-gray-50 dark:bg-gray-800 p-4 rounded-lg">
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
                  Admin Access Code: <span className="font-mono font-semibold">SHOPCO_ADMIN_2024</span>
                </p>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
                  Super Admin Key: <span className="font-mono font-semibold">SHOPCO_SUPER_2024</span>
                </p>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Emergency Code: <span className="font-mono font-semibold">EMERGENCY_ACCESS_2024</span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Notification Settings */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md border border-sem-border-default dark:border-sem-border-default-dark">
        <div className="p-6 border-b border-sem-border-default dark:border-sem-border-default-dark">
          <h3 className="text-lg font-semibold flex items-center gap-2">
            <Mail className="h-5 w-5" />
            Notification Settings
          </h3>
        </div>
        <div className="p-6">
          <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
            Configure notification preferences for system alerts and user communications.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <h4 className="font-medium text-gray-700 dark:text-gray-300">Email Notifications</h4>
              <div className="space-y-3">
                <label className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={settings.emailNotifications || false}
                    onChange={(e) => handleSettingChange('emailNotifications', e.target.checked)}
                    className="rounded h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 dark:border-gray-600"
                  />
                  <span>Enable email notifications</span>
                </label>
                <label className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={settings.orderNotifications || false}
                    onChange={(e) => handleSettingChange('orderNotifications', e.target.checked)}
                    className="rounded h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 dark:border-gray-600"
                  />
                  <span>New order notifications</span>
                </label>
                <label className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={settings.lowStockNotifications || false}
                    onChange={(e) => handleSettingChange('lowStockNotifications', e.target.checked)}
                    className="rounded h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 dark:border-gray-600"
                  />
                  <span>Low stock alerts</span>
                </label>
              </div>
            </div>
            <div className="space-y-4">
              <h4 className="font-medium text-gray-700 dark:text-gray-300">System Alerts</h4>
              <div className="space-y-3">
                <label className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={settings.systemAlerts || false}
                    onChange={(e) => handleSettingChange('systemAlerts', e.target.checked)}
                    className="rounded h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 dark:border-gray-600"
                  />
                  <span>System maintenance alerts</span>
                </label>
                <label className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={settings.securityAlerts || false}
                    onChange={(e) => handleSettingChange('securityAlerts', e.target.checked)}
                    className="rounded h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 dark:border-gray-600"
                  />
                  <span>Security alerts</span>
                </label>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* About Us Section */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md border border-sem-border-default dark:border-sem-border-default-dark">
        <div className="p-6 border-b border-sem-border-default dark:border-sem-border-default-dark">
          <h3 className="text-lg font-semibold flex items-center gap-2">
            <Settings className="h-5 w-5" />
            About Us Page Content
          </h3>
        </div>
        <div className="p-6">
          <textarea
            className={`w-full ${adminInput} min-h-[100px]`}
            value={settings.aboutUsContent || ''}
            onChange={e => handleSettingChange('aboutUsContent', e.target.value)}
            placeholder="Enter About Us page content..."
          />
        </div>
      </div>

      {/* Contact Us Section */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md border border-sem-border-default dark:border-sem-border-default-dark">
        <div className="p-6 border-b border-sem-border-default dark:border-sem-border-default-dark">
          <h3 className="text-lg font-semibold flex items-center gap-2">
            <Mail className="h-5 w-5" />
            Contact Us Page Content
          </h3>
        </div>
        <div className="p-6">
          <textarea
            className={`w-full ${adminInput} min-h-[100px]`}
            value={settings.contactUsContent || ''}
            onChange={e => handleSettingChange('contactUsContent', e.target.value)}
            placeholder="Enter Contact Us page content..."
          />
        </div>
      </div>

      {/* Team Section */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md border border-sem-border-default dark:border-sem-border-default-dark">
        <div className="p-6 border-b border-sem-border-default dark:border-sem-border-default-dark">
          <h3 className="text-lg font-semibold flex items-center gap-2">
            <Settings className="h-5 w-5" />
            Team Members
          </h3>
        </div>
        <div className="p-6">
          <div className="space-y-6">
            {(settings.team || []).map((member, idx) => (
              <div key={idx} className="flex flex-col md:flex-row items-center gap-4 border-b pb-4 last:border-b-0">
                <img src={member.imageUrl} alt={member.name} className="w-20 h-20 rounded-full object-cover border-2 border-blue-200" />
                <div className="flex-1 flex flex-col md:flex-row gap-4 items-center">
                  <input
                    type="text"
                    className={adminInput}
                    value={member.name}
                    onChange={e => {
                      const newTeam = [...settings.team];
                      newTeam[idx].name = e.target.value;
                      handleSettingChange('team', newTeam);
                    }}
                    placeholder="Name"
                  />
                  <input
                    type="text"
                    className={adminInput}
                    value={member.role}
                    onChange={e => {
                      const newTeam = [...settings.team];
                      newTeam[idx].role = e.target.value;
                      handleSettingChange('team', newTeam);
                    }}
                    placeholder="Role"
                  />
                  <input
                    type="text"
                    className={adminInput}
                    value={member.imageUrl}
                    onChange={e => {
                      const newTeam = [...settings.team];
                      newTeam[idx].imageUrl = e.target.value;
                      handleSettingChange('team', newTeam);
                    }}
                    placeholder="Image URL"
                  />
                  <button
                    onClick={() => {
                      const newTeam = settings.team.filter((_, i) => i !== idx);
                      handleSettingChange('team', newTeam);
                    }}
                    className="px-3 py-2 text-red-600 hover:bg-red-50 rounded-md transition-colors"
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}
            <button
              onClick={() => {
                const newTeam = [...(settings.team || []), { name: '', role: '', imageUrl: '' }];
                handleSettingChange('team', newTeam);
              }}
              className="w-full border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-md py-3 text-gray-600 dark:text-gray-400 hover:border-gray-400 hover:text-gray-700 dark:hover:text-gray-300 transition-colors"
            >
              + Add Team Member
            </button>
          </div>
        </div>
      </div>

      {/* System Information */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md border border-sem-border-default dark:border-sem-border-default-dark">
        <div className="p-6 border-b border-sem-border-default dark:border-sem-border-default-dark">
          <h3 className="text-lg font-semibold flex items-center gap-2">
            <Settings className="h-5 w-5" />
            System Information
          </h3>
        </div>
        <div className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-blue-50 p-4 rounded-lg">
              <h4 className="font-medium text-blue-800">System Version</h4>
              <p className="text-blue-600">v1.0.0</p>
            </div>
            <div className="bg-green-50 p-4 rounded-lg">
              <h4 className="font-medium text-green-800">Database Status</h4>
              <p className="text-green-600">Connected</p>
            </div>
            <div className="bg-purple-50 p-4 rounded-lg">
              <h4 className="font-medium text-purple-800">Founded Year</h4>
              <p className="text-purple-600">{settings.foundedYear}</p>
            </div>
            <div className="bg-orange-50 p-4 rounded-lg">
              <h4 className="font-medium text-orange-800">Customer Base</h4>
              <p className="text-orange-600">{settings.customerCount}</p>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mt-4">
            <div className="bg-indigo-50 p-4 rounded-lg">
              <h4 className="font-medium text-indigo-800">Products</h4>
              <p className="text-indigo-600">{settings.productCount}</p>
            </div>
            <div className="bg-teal-50 p-4 rounded-lg">
              <h4 className="font-medium text-teal-800">Support Hours</h4>
              <p className="text-teal-600">{settings.supportHours}</p>
            </div>
            <div className="bg-pink-50 p-4 rounded-lg">
              <h4 className="font-medium text-pink-800">Emergency Support</h4>
              <p className="text-pink-600">{settings.emergencySupport}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Database Settings */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md border border-sem-border-default dark:border-sem-border-default-dark">
        <div className="p-6 border-b border-sem-border-default dark:border-sem-border-default-dark">
          <h3 className="text-lg font-semibold flex items-center gap-2">
            <Database className="h-5 w-5" />
            Database & Backup
          </h3>
        </div>
        <div className="p-6">
          <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
            Manage database operations and system backups.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <button className="flex items-center gap-2 border border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700 px-4 py-2 rounded-md transition-colors">
              <Database className="h-4 w-4" />
              Backup Database
            </button>
            <button className="flex items-center gap-2 border border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700 px-4 py-2 rounded-md transition-colors">
              <Database className="h-4 w-4" />
              Export Data
            </button>
            <button className="flex items-center gap-2 border border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700 px-4 py-2 rounded-md transition-colors">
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
