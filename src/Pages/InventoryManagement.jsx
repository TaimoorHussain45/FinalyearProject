import React, { useState, useEffect } from 'react';
import { toast } from 'react-toastify';
import { inventoryService } from '../services/apiService'; // Import inventoryService
import { ToastContainer } from 'react-toastify'; // Import ToastContainer
import { 
  FaBox, 
  FaExclamationTriangle, 
  FaTimes, 
  FaCheckCircle,
  FaChartLine,
  FaDownload,
  FaPlus,
  FaMinus,
  FaEdit,
  FaHistory,
  FaBell,
  FaFilter,
  FaSearch,
  FaSort,
  FaEye,
  FaTrash,
  FaCog,
  FaFileExport,
  FaFileImport,
  FaSync,
  FaWarehouse,
  FaTruck,
  FaDollarSign,
  FaClipboardList
} from 'react-icons/fa';

const InventoryManagement = () => {
  const [overview, setOverview] = useState({});
  const [analytics, setAnalytics] = useState({});
  const [lowStockProducts, setLowStockProducts] = useState([]);
  const [outOfStockProducts, setOutOfStockProducts] = useState([]);
  const [alerts, setAlerts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('overview');
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [showStockModal, setShowStockModal] = useState(false);
  const [showHistoryModal, setShowHistoryModal] = useState(false);
  const [showBulkModal, setShowBulkModal] = useState(false);
  const [stockHistory, setStockHistory] = useState([]);
  const [filters, setFilters] = useState({
    threshold: 10,
    search: '',
    category: '',
    status: ''
  });
  const [pagination, setPagination] = useState({
    currentPage: 1,
    totalPages: 1,
    totalItems: 0
  });

  useEffect(() => {
    fetchOverview();
    fetchAnalytics();
  }, []);

  useEffect(() => {
    if (activeTab === 'low-stock') {
      fetchLowStockProducts();
    } else if (activeTab === 'out-of-stock') {
      fetchOutOfStockProducts();
    } else if (activeTab === 'alerts') {
      fetchAlerts();
    }
  }, [activeTab, filters, pagination.currentPage]);

  const fetchOverview = async () => {
    try {
      const response = await inventoryService.getInventoryOverview(); // Use inventoryService
      setOverview(response.overview);
    } catch (error) {
      console.error('Error fetching overview:', error);
      toast.error('Failed to fetch inventory overview');
    }
  };

  const fetchAnalytics = async () => {
    try {
      const response = await inventoryService.getInventoryAnalytics(); // Use inventoryService
      setAnalytics(response.analytics);
    } catch (error) {
      console.error('Error fetching analytics:', error);
      toast.error('Failed to fetch inventory analytics');
    } finally {
      setLoading(false);
    }
  };

  const fetchLowStockProducts = async () => {
    try {
      const params = {
        ...filters,
        page: pagination.currentPage,
        limit: 20
      };
      const response = await inventoryService.getLowStockProducts(params); // Use inventoryService
      setLowStockProducts(response.products);
      setPagination(response.pagination);
    } catch (error) {
      console.error('Error fetching low stock products:', error);
      toast.error('Failed to fetch low stock products');
    }
  };

  const fetchOutOfStockProducts = async () => {
    try {
      const params = {
        ...filters,
        page: pagination.currentPage,
        limit: 20
      };
      const response = await inventoryService.getOutOfStockProducts(params); // Use inventoryService
      setOutOfStockProducts(response.products);
      setPagination(response.pagination);
    } catch (error) {
      console.error('Error fetching out of stock products:', error);
      toast.error('Failed to fetch out of stock products');
    }
  };

  const fetchAlerts = async () => {
    try {
      const params = {
        ...filters,
        page: pagination.currentPage,
        limit: 20
      };
      const response = await inventoryService.getInventoryAlerts(params); // Use inventoryService
      setAlerts(response.alerts);
      setPagination(response.pagination);
    } catch (error) {
      console.error('Error fetching alerts:', error);
      toast.error('Failed to fetch inventory alerts');
    }
  };

  const fetchStockHistory = async (productId) => {
    try {
      const response = await inventoryService.getStockHistory(productId); // Use inventoryService
      setStockHistory(response.history);
    } catch (error) {
      console.error('Error fetching stock history:', error);
      toast.error('Failed to fetch stock history');
    }
  };

  const handleUpdateStock = async (stockData) => {
    try {
      await inventoryService.updateProductStock(stockData); // Use inventoryService
      setShowStockModal(false);
      setSelectedProduct(null);
      toast.success('Stock updated successfully'); // Add toast success
      
      // Refresh data
      if (activeTab === 'low-stock') {
        fetchLowStockProducts();
      } else if (activeTab === 'out-of-stock') {
        fetchOutOfStockProducts();
      }
      fetchOverview();
    } catch (error) {
      console.error('Error updating stock:', error);
      toast.error(`Failed to update stock: ${error.message}`); // Add toast error
    }
  };

  const handleBulkUpdate = async (updates) => {
    try {
      await inventoryService.bulkUpdateStock(updates); // Use inventoryService
      setShowBulkModal(false);
      toast.success('Bulk stock update completed successfully'); // Add toast success
      
      // Refresh data
      if (activeTab === 'low-stock') {
        fetchLowStockProducts();
      } else if (activeTab === 'out-of-stock') {
        fetchOutOfStockProducts();
      }
      fetchOverview();
    } catch (error) {
      console.error('Error bulk updating stock:', error);
      toast.error(`Failed to perform bulk update: ${error.message}`); // Add toast error
    }
  };

  const handleResolveAlert = async (productId, variantId, alertId) => {
    try {
      await inventoryService.resolveInventoryAlert(productId, variantId, alertId); // Use inventoryService
      fetchAlerts();
      fetchOverview();
      toast.success('Alert resolved successfully'); // Add toast success
    } catch (error) {
      console.error('Error resolving alert:', error);
      toast.error(`Failed to resolve alert: ${error.message}`); // Add toast error
    }
  };

  const handleExportReport = async (format = 'json') => {
    try {
      const response = await inventoryService.exportInventoryReport(format); // Use inventoryService
      
      if (format === 'csv') {
        // Handle CSV download
        const blob = new Blob([response], { type: 'text/csv' });
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `inventory-report-${new Date().toISOString().split('T')[0]}.csv`;
        a.click();
        window.URL.revokeObjectURL(url);
      } else {
        // Handle JSON download
        const dataStr = JSON.stringify(response, null, 2);
        const dataBlob = new Blob([dataStr], { type: 'application/json' });
        const url = window.URL.createObjectURL(dataBlob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `inventory-report-${new Date().toISOString().split('T')[0]}.json`;
        a.click();
        window.URL.revokeObjectURL(url);
      }
      
      toast.success('Inventory report exported successfully');
    } catch (error) {
      console.error('Error exporting report:', error);
      toast.error(`Failed to export report: ${error.message}`);
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'in_stock':
        return 'bg-green-100 text-green-800';
      case 'low_stock':
        return 'bg-yellow-100 text-yellow-800';
      case 'out_of_stock':
        return 'bg-red-100 text-red-800';
      case 'overstock':
        return 'bg-blue-100 text-blue-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getAlertColor = (type) => {
    switch (type) {
      case 'low_stock':
        return 'bg-yellow-100 text-yellow-800';
      case 'out_of_stock':
        return 'bg-red-100 text-red-800';
      case 'overstock':
        return 'bg-blue-100 text-blue-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(amount || 0);
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const StockUpdateModal = ({ product, onUpdate, onClose }) => {
    const [formData, setFormData] = useState({
      action: 'add',
      quantity: 0,
      reason: 'adjustment',
      notes: ''
    });

    if (!product) return null;

    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
        <div className="bg-white rounded-lg max-w-md w-full">
          <div className="p-6">
            <h3 className="text-lg font-semibold mb-4">Update Stock</h3>
            <p className="text-gray-600 mb-4">{product.title}</p>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Action
                </label>
                <select
                  value={formData.action}
                  onChange={(e) => setFormData({ ...formData, action: e.target.value })}
                  className="w-full p-2 border border-gray-300 rounded focus:ring-2 focus:ring-blue-500"
                >
                  <option value="add">Add Stock</option>
                  <option value="remove">Remove Stock</option>
                  <option value="set">Set Stock</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Quantity
                </label>
                <input
                  type="number"
                  value={formData.quantity}
                  onChange={(e) => setFormData({ ...formData, quantity: parseInt(e.target.value) })}
                  className="w-full p-2 border border-gray-300 rounded focus:ring-2 focus:ring-blue-500"
                  min="0"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Reason
                </label>
                <select
                  value={formData.reason}
                  onChange={(e) => setFormData({ ...formData, reason: e.target.value })}
                  className="w-full p-2 border border-gray-300 rounded focus:ring-2 focus:ring-blue-500"
                >
                  <option value="purchase">Purchase</option>
                  <option value="sale">Sale</option>
                  <option value="return">Return</option>
                  <option value="damage">Damage</option>
                  <option value="adjustment">Adjustment</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Notes
                </label>
                <textarea
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  className="w-full p-2 border border-gray-300 rounded focus:ring-2 focus:ring-blue-500"
                  rows="3"
                  placeholder="Optional notes..."
                />
              </div>
            </div>

            <div className="flex justify-end space-x-3 mt-6">
              <button
                onClick={onClose}
                className="px-4 py-2 bg-gray-600 text-white rounded hover:bg-gray-700"
              >
                Cancel
              </button>
              <button
                onClick={() => onUpdate({
                  productId: product._id,
                  ...formData
                })}
                className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
              >
                Update Stock
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  };

  const StockHistoryModal = ({ product, history, onClose }) => {
    if (!product) return null;

    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
        <div className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto">
          <div className="p-6">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-lg font-semibold">Stock History</h3>
              <button onClick={onClose} className="text-gray-500 hover:text-gray-700">
                <FaTimes size={24} />
              </button>
            </div>

            <p className="text-gray-600 mb-4">{product.title}</p>

            <div className="overflow-x-auto">
              <table className="min-w-full border">
                <thead>
                  <tr className="bg-gray-50">
                    <th className="px-4 py-2 text-left">Date</th>
                    <th className="px-4 py-2 text-left">Action</th>
                    <th className="px-4 py-2 text-left">Quantity</th>
                    <th className="px-4 py-2 text-left">Previous Stock</th>
                    <th className="px-4 py-2 text-left">New Stock</th>
                    <th className="px-4 py-2 text-left">Reason</th>
                    <th className="px-4 py-2 text-left">Performed By</th>
                  </tr>
                </thead>
                <tbody>
                  {history.map((entry, index) => (
                    <tr key={index} className="border-t">
                      <td className="px-4 py-2">{formatDate(entry.timestamp)}</td>
                      <td className="px-4 py-2 capitalize">{entry.action}</td>
                      <td className="px-4 py-2">{entry.quantity}</td>
                      <td className="px-4 py-2">{entry.previousStock}</td>
                      <td className="px-4 py-2">{entry.newStock}</td>
                      <td className="px-4 py-2 capitalize">{entry.reason}</td>
                      <td className="px-4 py-2">{entry.performedBy?.username || 'System'}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    );
  };

  const BulkUpdateModal = ({ onUpdate, onClose }) => {
    const [updates, setUpdates] = useState([{
      productId: '',
      variantId: '',
      action: 'add',
      quantity: 0,
      reason: 'adjustment'
    }]);

    const addUpdate = () => {
      setUpdates([...updates, {
        productId: '',
        variantId: '',
        action: 'add',
        quantity: 0,
        reason: 'adjustment'
      }]);
    };

    const removeUpdate = (index) => {
      setUpdates(updates.filter((_, i) => i !== index));
    };

    const updateField = (index, field, value) => {
      const newUpdates = [...updates];
      newUpdates[index][field] = value;
      setUpdates(newUpdates);
    };

    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
        <div className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto">
          <div className="p-6">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-lg font-semibold">Bulk Stock Update</h3>
              <button onClick={onClose} className="text-gray-500 hover:text-gray-700">
                <FaTimes size={24} />
              </button>
            </div>

            <div className="space-y-4">
              {updates.map((update, index) => (
                <div key={index} className="border p-4 rounded">
                  <div className="flex justify-between items-center mb-2">
                    <h4 className="font-medium">Update {index + 1}</h4>
                    <button
                      onClick={() => removeUpdate(index)}
                      className="text-red-600 hover:text-red-800"
                    >
                      <FaTrash />
                    </button>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Product ID
                      </label>
                      <input
                        type="text"
                        value={update.productId}
                        onChange={(e) => updateField(index, 'productId', e.target.value)}
                        className="w-full p-2 border border-gray-300 rounded focus:ring-2 focus:ring-blue-500"
                        placeholder="Product ID"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Action
                      </label>
                      <select
                        value={update.action}
                        onChange={(e) => updateField(index, 'action', e.target.value)}
                        className="w-full p-2 border border-gray-300 rounded focus:ring-2 focus:ring-blue-500"
                      >
                        <option value="add">Add</option>
                        <option value="remove">Remove</option>
                        <option value="set">Set</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Quantity
                      </label>
                      <input
                        type="number"
                        value={update.quantity}
                        onChange={(e) => updateField(index, 'quantity', parseInt(e.target.value))}
                        className="w-full p-2 border border-gray-300 rounded focus:ring-2 focus:ring-blue-500"
                        min="0"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Reason
                      </label>
                      <select
                        value={update.reason}
                        onChange={(e) => updateField(index, 'reason', e.target.value)}
                        className="w-full p-2 border border-gray-300 rounded focus:ring-2 focus:ring-blue-500"
                      >
                        <option value="purchase">Purchase</option>
                        <option value="sale">Sale</option>
                        <option value="return">Return</option>
                        <option value="damage">Damage</option>
                        <option value="adjustment">Adjustment</option>
                      </select>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex justify-between items-center mt-6">
              <button
                onClick={addUpdate}
                className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700 flex items-center space-x-2"
              >
                <FaPlus />
                <span>Add Update</span>
              </button>

              <div className="flex space-x-3">
                <button
                  onClick={onClose}
                  className="px-4 py-2 bg-gray-600 text-white rounded hover:bg-gray-700"
                >
                  Cancel
                </button>
                <button
                  onClick={() => onUpdate(updates)}
                  className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
                >
                  Update All
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <ToastContainer /> {/* Add ToastContainer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Inventory Management</h1>
          <p className="text-gray-600 mt-2">Manage product inventory, stock levels, and alerts</p>
        </div>

        {/* Overview Cards */}
        {activeTab === 'overview' && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <div className="bg-white p-6 rounded-lg shadow">
              <div className="flex items-center">
                <FaWarehouse className="text-blue-500 text-2xl" />
                <div className="ml-4">
                  <p className="text-sm text-gray-600">Total Products</p>
                  <p className="text-2xl font-bold">{overview.totalProducts || 0}</p>
                </div>
              </div>
            </div>
            <div className="bg-white p-6 rounded-lg shadow">
              <div className="flex items-center">
                <FaExclamationTriangle className="text-yellow-500 text-2xl" />
                <div className="ml-4">
                  <p className="text-sm text-gray-600">Low Stock</p>
                  <p className="text-2xl font-bold">{overview.lowStockProducts || 0}</p>
                </div>
              </div>
            </div>
            <div className="bg-white p-6 rounded-lg shadow">
              <div className="flex items-center">
                <FaTimes className="text-red-500 text-2xl" />
                <div className="ml-4">
                  <p className="text-sm text-gray-600">Out of Stock</p>
                  <p className="text-2xl font-bold">{overview.outOfStockProducts || 0}</p>
                </div>
              </div>
            </div>
            <div className="bg-white p-6 rounded-lg shadow">
              <div className="flex items-center">
                <FaDollarSign className="text-green-500 text-2xl" />
                <div className="ml-4">
                  <p className="text-sm text-gray-600">Total Value</p>
                  <p className="text-2xl font-bold">{formatCurrency(overview.totalStockValue || 0)}</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Tabs */}
        <div className="bg-white rounded-lg shadow mb-6">
          <div className="border-b border-gray-200">
            <nav className="flex space-x-8 px-6">
              {[
                { key: 'overview', label: 'Overview', icon: FaChartLine },
                { key: 'low-stock', label: 'Low Stock', icon: FaExclamationTriangle },
                { key: 'out-of-stock', label: 'Out of Stock', icon: FaTimes },
                { key: 'alerts', label: 'Alerts', icon: FaBell }
              ].map((tab) => {
                const Icon = tab.icon;
                return (
                  <button
                    key={tab.key}
                    onClick={() => setActiveTab(tab.key)}
                    className={`py-4 px-1 border-b-2 font-medium text-sm flex items-center space-x-2 ${
                      activeTab === tab.key
                        ? 'border-blue-500 text-blue-600'
                        : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                    }`}
                  >
                    <Icon />
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </nav>
          </div>

          {/* Tab Content */}
          <div className="p-6">
            {/* Overview Tab */}
            {activeTab === 'overview' && (
              <div>
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-xl font-semibold">Inventory Overview</h2>
                  <div className="flex space-x-3">
                    <button
                      onClick={() => handleExportReport('json')}
                      className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700 flex items-center space-x-2"
                    >
                      <FaFileExport />
                      <span>Export JSON</span>
                    </button>
                    <button
                      onClick={() => handleExportReport('csv')}
                      className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 flex items-center space-x-2"
                    >
                      <FaFileExport />
                      <span>Export CSV</span>
                    </button>
                  </div>
                </div>

                {/* Analytics Charts */}
                {analytics.categoryStock && (
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <div className="bg-gray-50 p-4 rounded">
                      <h3 className="text-lg font-semibold mb-4">Stock by Category</h3>
                      <div className="space-y-3">
                        {analytics.categoryStock.map((category, index) => (
                          <div key={index} className="flex justify-between items-center">
                            <span className="font-medium">{category._id}</span>
                            <span className="text-gray-600">{category.totalStock} units</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="bg-gray-50 p-4 rounded">
                      <h3 className="text-lg font-semibold mb-4">Alert Statistics</h3>
                      <div className="space-y-3">
                        {analytics.alertStats?.map((alert, index) => (
                          <div key={index} className="flex justify-between items-center">
                            <span className="font-medium capitalize">{alert._id.replace('_', ' ')}</span>
                            <span className="text-gray-600">{alert.activeCount} active</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Low Stock Tab */}
            {activeTab === 'low-stock' && (
              <div>
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-xl font-semibold">Low Stock Products</h2>
                  <button
                    onClick={() => setShowBulkModal(true)}
                    className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 flex items-center space-x-2"
                  >
                    <FaPlus />
                    <span>Bulk Update</span>
                  </button>
                </div>

                <div className="overflow-x-auto">
                  <table className="min-w-full border">
                    <thead>
                      <tr className="bg-gray-50">
                        <th className="px-4 py-2 text-left">Product</th>
                        <th className="px-4 py-2 text-left">Category</th>
                        <th className="px-4 py-2 text-left">Current Stock</th>
                        <th className="px-4 py-2 text-left">Status</th>
                        <th className="px-4 py-2 text-left">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {lowStockProducts.map((product) => (
                        <tr key={product._id} className="border-t">
                          <td className="px-4 py-2">
                            <div>
                              <p className="font-medium">{product.title}</p>
                              <p className="text-sm text-gray-600">{product._id}</p>
                            </div>
                          </td>
                          <td className="px-4 py-2 capitalize">{product.category}</td>
                          <td className="px-4 py-2">{product.inventory?.totalStock || 0}</td>
                          <td className="px-4 py-2">
                            <span className={`px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(product.inventory?.inventoryStatus)}`}>
                              {product.inventory?.inventoryStatus?.replace('_', ' ') || 'Unknown'}
                            </span>
                          </td>
                          <td className="px-4 py-2">
                            <div className="flex space-x-2">
                              <button
                                onClick={() => {
                                  setSelectedProduct(product);
                                  setShowStockModal(true);
                                }}
                                className="text-blue-600 hover:text-blue-800"
                                title="Update Stock"
                              >
                                <FaEdit />
                              </button>
                              <button
                                onClick={() => {
                                  setSelectedProduct(product);
                                  fetchStockHistory(product._id);
                                  setShowHistoryModal(true);
                                }}
                                className="text-green-600 hover:text-green-800"
                                title="View History"
                              >
                                <FaHistory />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* Out of Stock Tab */}
            {activeTab === 'out-of-stock' && (
              <div>
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-xl font-semibold">Out of Stock Products</h2>
                  <button
                    onClick={() => setShowBulkModal(true)}
                    className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 flex items-center space-x-2"
                  >
                    <FaPlus />
                    <span>Bulk Update</span>
                  </button>
                </div>

                <div className="overflow-x-auto">
                  <table className="min-w-full border">
                    <thead>
                      <tr className="bg-gray-50">
                        <th className="px-4 py-2 text-left">Product</th>
                        <th className="px-4 py-2 text-left">Category</th>
                        <th className="px-4 py-2 text-left">Last Updated</th>
                        <th className="px-4 py-2 text-left">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {outOfStockProducts.map((product) => (
                        <tr key={product._id} className="border-t">
                          <td className="px-4 py-2">
                            <div>
                              <p className="font-medium">{product.title}</p>
                              <p className="text-sm text-gray-600">{product._id}</p>
                            </div>
                          </td>
                          <td className="px-4 py-2 capitalize">{product.category}</td>
                          <td className="px-4 py-2">{formatDate(product.updatedAt)}</td>
                          <td className="px-4 py-2">
                            <div className="flex space-x-2">
                              <button
                                onClick={() => {
                                  setSelectedProduct(product);
                                  setShowStockModal(true);
                                }}
                                className="text-blue-600 hover:text-blue-800"
                                title="Update Stock"
                              >
                                <FaEdit />
                              </button>
                              <button
                                onClick={() => {
                                  setSelectedProduct(product);
                                  fetchStockHistory(product._id);
                                  setShowHistoryModal(true);
                                }}
                                className="text-green-600 hover:text-green-800"
                                title="View History"
                              >
                                <FaHistory />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* Alerts Tab */}
            {activeTab === 'alerts' && (
              <div>
                <h2 className="text-xl font-semibold mb-6">Inventory Alerts</h2>

                <div className="space-y-4">
                  {alerts.map((alert, index) => (
                    <div key={index} className="border rounded-lg p-4">
                      <div className="flex justify-between items-start">
                        <div className="flex-1">
                          <div className="flex items-center space-x-3 mb-2">
                            <span className={`px-2 py-1 text-xs font-medium rounded-full ${getAlertColor(alert.alert.type)}`}>
                              {alert.alert.type.replace('_', ' ')}
                            </span>
                            <span className="text-sm text-gray-600">
                              Threshold: {alert.alert.threshold}
                            </span>
                          </div>
                          <h3 className="font-medium">{alert.productTitle}</h3>
                          <p className="text-sm text-gray-600">
                            Size: {alert.size} | Current Stock: {alert.currentStock}
                          </p>
                          <p className="text-sm text-gray-600">
                            Created: {formatDate(alert.alert.createdAt)}
                          </p>
                        </div>
                        <button
                          onClick={() => handleResolveAlert(alert.productId, alert.variantId, alert.alert._id)}
                          className="px-3 py-1 bg-green-600 text-white rounded hover:bg-green-700 text-sm"
                        >
                          Resolve
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Modals */}
      {showStockModal && (
        <StockUpdateModal
          product={selectedProduct}
          onUpdate={handleUpdateStock}
          onClose={() => {
            setShowStockModal(false);
            setSelectedProduct(null);
          }}
        />
      )}

      {showHistoryModal && (
        <StockHistoryModal
          product={selectedProduct}
          history={stockHistory}
          onClose={() => {
            setShowHistoryModal(false);
            setSelectedProduct(null);
          }}
        />
      )}

      {showBulkModal && (
        <BulkUpdateModal
          onUpdate={handleBulkUpdate}
          onClose={() => setShowBulkModal(false)}
        />
      )}
    </div>
  );
};

export default InventoryManagement; 