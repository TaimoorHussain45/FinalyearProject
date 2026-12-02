import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { paymentService, orderService } from '../services/apiService';
import { withInFlightGuard } from '../utils/inFlightGuard';
import { resolveProductImage } from "../utils/productImage";
import { 
  FaCreditCard, 
  FaMoneyBillWave,
  FaChartLine,
  FaDownload,
  FaEye,
  FaUndo,
  FaTimes,
  FaFilter,
  FaSearch,
  FaSort,
  FaCalendarAlt,
  FaDollarSign,
  FaReceipt,
  FaCheckCircle,
  FaExclamationTriangle,
  FaClock,
  FaBan,
  FaHistory,
  FaFileExport,
  FaSync,
  FaWallet,
  FaUniversity
} from 'react-icons/fa';

const PaymentManagement = () => {
  const [payments, setPayments] = useState([]);
  const [paymentStats, setPaymentStats] = useState({});
  const [analytics, setAnalytics] = useState({});
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('overview');
  const [selectedPayment, setSelectedPayment] = useState(null);
  const [showPaymentDetails, setShowPaymentDetails] = useState(false);
  const [showRefundModal, setShowRefundModal] = useState(false);
  const [refundingPayment, setRefundingPayment] = useState(null);
  const [filters, setFilters] = useState({
    status: '',
    paymentMethod: '',
    search: '',
    sortBy: 'createdAt',
    sortOrder: 'desc'
  });
  const [pagination, setPagination] = useState({
    currentPage: 1,
    totalPages: 1,
    totalPayments: 0
  });

  const navigate = useNavigate();

  useEffect(() => {
    fetchPaymentStats();
    fetchAnalytics();
  }, []);

  useEffect(() => {
    if (activeTab === 'payments') {
      fetchPayments();
    }
  }, [activeTab, filters, pagination.currentPage]);

  const fetchPaymentStats = async () => {
    try {
      const response = await paymentService.getPaymentStats(); // Use paymentService
      setPaymentStats(response.stats);
    } catch (error) {
      console.error('Error fetching payment stats:', error);
    }
  };

  const fetchAnalytics = async () => {
    try {
      const response = await paymentService.getPaymentAnalytics(); // Use paymentService
      setAnalytics(response.analytics);
    } catch (error) {
      console.error('Error fetching analytics:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchPayments = async () => {
    try {
      setLoading(true);
      const params = {
        ...filters,
        page: pagination.currentPage,
        limit: 20
      };
      const response = await paymentService.getUserPayments(params); // Use paymentService
      setPayments(response.payments);
      setPagination(response.pagination);
    } catch (error) {
      console.error('Error fetching payments:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleRefund = async (paymentId, amount, reason) => {
    const { skipped } = await withInFlightGuard(`payment-refund:${paymentId}`, async () => {
      try {
        setRefundingPayment(paymentId);
        await paymentService.adminProcessRefund(paymentId, { amount, reason });
        setShowRefundModal(false);
        fetchPayments();
        fetchPaymentStats();
      } catch (error) {
        console.error('Error processing refund:', error);
      } finally {
        setRefundingPayment(null);
      }
    });
    if (skipped) return;
  };

  const handleCancelPayment = async (paymentId, reason) => {
    const { skipped } = await withInFlightGuard(`payment-cancel:${paymentId}`, async () => {
      try {
        await paymentService.cancelPayment(paymentId, { reason });
        fetchPayments();
        fetchPaymentStats();
      } catch (error) {
        console.error('Error cancelling payment:', error);
      }
    });
    if (skipped) return;
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'completed':
        return <FaCheckCircle className="text-green-500" />;
      case 'pending':
        return <FaClock className="text-yellow-500" />;
      case 'processing':
        return <FaSync className="text-blue-500" />;
      case 'failed':
        return <FaExclamationTriangle className="text-red-500" />;
      case 'cancelled':
        return <FaBan className="text-gray-500" />;
      case 'refunded':
        return <FaUndo className="text-purple-500" />;
      default:
        return <FaClock className="text-gray-500" />;
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'completed':
        return 'bg-green-100 text-green-800';
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      case 'processing':
        return 'bg-blue-100 text-blue-800';
      case 'failed':
        return 'bg-red-100 text-red-800';
      case 'cancelled':
        return 'bg-gray-100 text-gray-800';
      case 'refunded':
        return 'bg-purple-100 text-purple-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getPaymentMethodIcon = (method) => {
    switch (method) {
      case 'stripe':
        return <FaCreditCard className="text-blue-500" />;
      case 'cash_on_delivery':
        return <FaMoneyBillWave className="text-green-500" />;
      case 'bank_transfer':
        return <FaUniversity className="text-gray-500" />;
      case 'wallet':
        return <FaWallet className="text-orange-500" />;
      default:
        return <FaCreditCard className="text-gray-500" />;
    }
  };

  const formatCurrency = (amount, currency = 'USD') => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: currency
    }).format(amount || 0);
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const PaymentDetailsModal = ({ payment, onClose }) => {
    if (!payment) return null;

    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
        <div className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto">
          <div className="p-6">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold">Payment Details</h2>
              <button
                onClick={onClose}
                className="text-gray-500 hover:text-gray-700"
              >
                <FaTimes size={24} />
              </button>
            </div>

            {/* Payment Header */}
            <div className="bg-gray-50 p-4 rounded-lg mb-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <p className="text-sm text-gray-600">Payment Number</p>
                  <p className="font-semibold">{payment.paymentNumber}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Payment Date</p>
                  <p className="font-semibold">{formatDate(payment.createdAt)}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Total Amount</p>
                  <p className="font-semibold">{formatCurrency(payment.total, payment.currency)}</p>
                </div>
              </div>
            </div>

            {/* Payment Status */}
            <div className="mb-6">
              <h3 className="text-lg font-semibold mb-3">Payment Status</h3>
              <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded">
                {getStatusIcon(payment.status)}
                <div className="flex-1">
                  <p className="font-medium capitalize">{payment.status.replace('_', ' ')}</p>
                  <p className="text-sm text-gray-600">
                    {payment.processedAt ? `Processed: ${formatDate(payment.processedAt)}` : 'Not processed yet'}
                  </p>
                </div>
                <span className={`px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(payment.status)}`}>
                  {payment.status.replace('_', ' ')}
                </span>
              </div>
            </div>

            {/* Payment Method */}
            <div className="mb-6">
              <h3 className="text-lg font-semibold mb-3">Payment Method</h3>
              <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded">
                {getPaymentMethodIcon(payment.paymentMethod)}
                <div>
                  <p className="font-medium capitalize">{payment.paymentMethod.replace('_', ' ')}</p>
                  <p className="text-sm text-gray-600">Gateway: {payment.gateway}</p>
                </div>
              </div>
            </div>

            {/* Transaction History */}
            {payment.transactions && payment.transactions.length > 0 && (
              <div className="mb-6">
                <h3 className="text-lg font-semibold mb-3">Transaction History</h3>
                <div className="space-y-3">
                  {payment.transactions.map((transaction, index) => (
                    <div key={index} className="border rounded p-3">
                      <div className="flex justify-between items-start">
                        <div>
                          <p className="font-medium">Transaction {transaction.transactionId}</p>
                          <p className="text-sm text-gray-600">
                            {formatCurrency(transaction.amount, transaction.currency)} - {transaction.status}
                          </p>
                          <p className="text-sm text-gray-600">
                            {formatDate(transaction.createdAt)}
                          </p>
                        </div>
                        <span className={`px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(transaction.status)}`}>
                          {transaction.status}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Refund History */}
            {payment.refundTransactions && payment.refundTransactions.length > 0 && (
              <div className="mb-6">
                <h3 className="text-lg font-semibold mb-3">Refund History</h3>
                <div className="space-y-3">
                  {payment.refundTransactions.map((refund, index) => (
                    <div key={index} className="border rounded p-3 bg-red-50">
                      <div className="flex justify-between items-start">
                        <div>
                          <p className="font-medium">Refund {refund.transactionId}</p>
                          <p className="text-sm text-gray-600">
                            {formatCurrency(refund.amount, payment.currency)} - {refund.reason}
                          </p>
                          <p className="text-sm text-gray-600">
                            {formatDate(refund.processedAt)}
                          </p>
                        </div>
                        <FaUndo className="text-red-500" />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Order Items */}
            {payment.items && payment.items.length > 0 && (
              <div className="mb-6">
                <h3 className="text-lg font-semibold mb-3">Order Items</h3>
                <div className="space-y-4">
                  {payment.items.map((item, index) => (
                    <div key={index} className="flex items-center space-x-4 p-4 border rounded">
                      <img
                        src={resolveProductImage(item.product?.images?.[0]) || "/placeholder-image.jpg"}
                        alt={item.product?.title}
                        className="w-16 h-16 object-cover rounded"
                      />
                      <div className="flex-1">
                        <h4 className="font-medium">{item.product?.title}</h4>
                        <p className="text-sm text-gray-600">
                          Quantity: {item.quantity} | Price: {formatCurrency(item.price, payment.currency)}
                        </p>
                        <p className="text-sm font-medium">Total: {formatCurrency(item.total, payment.currency)}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Billing Information */}
            {payment.billingAddress && (
              <div className="mb-6">
                <h3 className="text-lg font-semibold mb-3">Billing Address</h3>
                <div className="bg-gray-50 p-4 rounded">
                  <p>{payment.billingAddress.firstName} {payment.billingAddress.lastName}</p>
                  <p>{payment.billingAddress.address}</p>
                  <p>{payment.billingAddress.city}, {payment.billingAddress.state} {payment.billingAddress.postalCode}</p>
                  <p>{payment.billingAddress.country}</p>
                  <p className="mt-2">Phone: {payment.billingAddress.phone}</p>
                </div>
              </div>
            )}

            {/* Action Buttons */}
            <div className="flex justify-end space-x-3">
              {payment.isRefundable && (
                <button
                  onClick={() => {
                    setShowRefundModal(true);
                    setSelectedPayment(payment);
                  }}
                  className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700 flex items-center space-x-2"
                >
                  <FaUndo />
                  <span>Process Refund</span>
                </button>
              )}
              {payment.status === 'pending' && (
                <button
                  onClick={() => handleCancelPayment(payment._id, 'User request')}
                  className="px-4 py-2 bg-gray-600 text-white rounded hover:bg-gray-700 flex items-center space-x-2"
                >
                  <FaBan />
                  <span>Cancel Payment</span>
                </button>
              )}
              <button
                onClick={onClose}
                className="px-4 py-2 bg-gray-600 text-white rounded hover:bg-gray-700"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  };

  const RefundModal = ({ payment, onRefund, onClose }) => {
    const [amount, setAmount] = useState('');
    const [reason, setReason] = useState('');

    if (!payment) return null;

    const maxRefundAmount = payment.refundableAmount || payment.total;

    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
        <div className="bg-white rounded-lg max-w-md w-full">
          <div className="p-6">
            <h3 className="text-lg font-semibold mb-4">Process Refund</h3>
            <p className="text-gray-600 mb-4">
              Payment: <strong>{payment.paymentNumber}</strong>
            </p>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Refund Amount
                </label>
                <input
                  type="number"
                  value={amount}
                  onChange={(e) => setAmount(parseFloat(e.target.value))}
                  className="w-full p-2 border border-gray-300 rounded focus:ring-2 focus:ring-blue-500"
                  min="0"
                  max={maxRefundAmount}
                  step="0.01"
                  placeholder={`Max: ${formatCurrency(maxRefundAmount, payment.currency)}`}
                />
                <p className="text-sm text-gray-500 mt-1">
                  Maximum refundable: {formatCurrency(maxRefundAmount, payment.currency)}
                </p>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Refund Reason
                </label>
                <select
                  value={reason}
                  onChange={(e) => setReason(e.target.value)}
                  className="w-full p-2 border border-gray-300 rounded focus:ring-2 focus:ring-blue-500"
                >
                  <option value="">Select a reason</option>
                  <option value="customer_request">Customer Request</option>
                  <option value="product_defective">Product Defective</option>
                  <option value="wrong_item">Wrong Item Received</option>
                  <option value="damaged">Item Damaged</option>
                  <option value="not_as_described">Not As Described</option>
                  <option value="duplicate_charge">Duplicate Charge</option>
                  <option value="other">Other</option>
                </select>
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
                onClick={() => onRefund(payment._id, amount, reason)}
                disabled={!amount || !reason || amount > maxRefundAmount || refundingPayment === payment._id}
                className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700 disabled:opacity-50"
              >
                {refundingPayment === payment._id ? 'Processing...' : 'Process Refund'}
              </button>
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
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Payment Management</h1>
          <p className="text-gray-600 mt-2">Track and manage your payment history</p>
        </div>

        {/* Payment Statistics */}
        {activeTab === 'overview' && paymentStats && Object.keys(paymentStats).length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <div className="bg-white p-6 rounded-lg shadow">
              <div className="flex items-center">
                <FaReceipt className="text-blue-500 text-2xl" />
                <div className="ml-4">
                  <p className="text-sm text-gray-600">Total Payments</p>
                  <p className="text-2xl font-bold">{paymentStats.totalPayments || 0}</p>
                </div>
              </div>
            </div>
            <div className="bg-white p-6 rounded-lg shadow">
              <div className="flex items-center">
                <FaCheckCircle className="text-green-500 text-2xl" />
                <div className="ml-4">
                  <p className="text-sm text-gray-600">Completed</p>
                  <p className="text-2xl font-bold">{paymentStats.completedPayments || 0}</p>
                </div>
              </div>
            </div>
            <div className="bg-white p-6 rounded-lg shadow">
              <div className="flex items-center">
                <FaDollarSign className="text-green-500 text-2xl" />
                <div className="ml-4">
                  <p className="text-sm text-gray-600">Total Amount</p>
                  <p className="text-2xl font-bold">{formatCurrency(paymentStats.totalAmount || 0)}</p>
                </div>
              </div>
            </div>
            <div className="bg-white p-6 rounded-lg shadow">
              <div className="flex items-center">
                <FaUndo className="text-purple-500 text-2xl" />
                <div className="ml-4">
                  <p className="text-sm text-gray-600">Refunded</p>
                  <p className="text-2xl font-bold">{paymentStats.refundedPayments || 0}</p>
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
                { key: 'payments', label: 'Payments', icon: FaReceipt }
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
                  <h2 className="text-xl font-semibold">Payment Overview</h2>
                  <button
                    onClick={() => {/* Export functionality */}}
                    className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700 flex items-center space-x-2"
                  >
                    <FaFileExport />
                    <span>Export Report</span>
                  </button>
                </div>

                {/* Analytics Charts */}
                {analytics.dailyData && (
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <div className="bg-gray-50 p-4 rounded">
                      <h3 className="text-lg font-semibold mb-4">Payment Trends</h3>
                      <div className="space-y-3">
                        {analytics.dailyData.slice(-7).map((day, index) => (
                          <div key={index} className="flex justify-between items-center">
                            <span className="font-medium">{day._id}</span>
                            <span className="text-gray-600">{formatCurrency(day.amount)}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="bg-gray-50 p-4 rounded">
                      <h3 className="text-lg font-semibold mb-4">Payment Methods</h3>
                      <div className="space-y-3">
                        {analytics.methodDistribution?.map((method, index) => (
                          <div key={index} className="flex justify-between items-center">
                            <span className="font-medium capitalize">{method._id.replace('_', ' ')}</span>
                            <span className="text-gray-600">{method.count} payments</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Payments Tab */}
            {activeTab === 'payments' && (
              <div>
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-xl font-semibold">Payment History</h2>
                </div>

                {/* Filters */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Status
                    </label>
                    <select
                      value={filters.status}
                      onChange={(e) => setFilters({ ...filters, status: e.target.value })}
                      className="w-full p-2 border border-gray-300 rounded focus:ring-2 focus:ring-blue-500"
                    >
                      <option value="">All Statuses</option>
                      <option value="completed">Completed</option>
                      <option value="pending">Pending</option>
                      <option value="processing">Processing</option>
                      <option value="failed">Failed</option>
                      <option value="cancelled">Cancelled</option>
                      <option value="refunded">Refunded</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Payment Method
                    </label>
                    <select
                      value={filters.paymentMethod}
                      onChange={(e) => setFilters({ ...filters, paymentMethod: e.target.value })}
                      className="w-full p-2 border border-gray-300 rounded focus:ring-2 focus:ring-blue-500"
                    >
                      <option value="">All Methods</option>
                      <option value="stripe">Stripe</option>
                      <option value="cash_on_delivery">Cash on Delivery</option>
                      <option value="bank_transfer">Bank Transfer</option>
                      <option value="wallet">Wallet</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Sort By
                    </label>
                    <select
                      value={filters.sortBy}
                      onChange={(e) => setFilters({ ...filters, sortBy: e.target.value })}
                      className="w-full p-2 border border-gray-300 rounded focus:ring-2 focus:ring-blue-500"
                    >
                      <option value="createdAt">Date</option>
                      <option value="total">Amount</option>
                      <option value="status">Status</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Search
                    </label>
                    <div className="relative">
                      <input
                        type="text"
                        placeholder="Payment number..."
                        value={filters.search}
                        onChange={(e) => setFilters({ ...filters, search: e.target.value })}
                        className="w-full p-2 pl-10 border border-gray-300 rounded focus:ring-2 focus:ring-blue-500"
                      />
                      <FaSearch className="absolute left-3 top-3 text-gray-400" />
                    </div>
                  </div>
                </div>

                {/* Payments List */}
                <div className="bg-white rounded-lg shadow overflow-hidden">
                  {loading ? (
                    <div className="p-8 text-center">
                      <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto"></div>
                      <p className="mt-2 text-gray-600">Loading payments...</p>
                    </div>
                  ) : payments.length === 0 ? (
                    <div className="p-8 text-center">
                      <FaReceipt className="text-gray-400 text-4xl mx-auto mb-4" />
                      <h3 className="text-lg font-medium text-gray-900 mb-2">No payments found</h3>
                      <p className="text-gray-600">You haven't made any payments yet.</p>
                    </div>
                  ) : (
                    <>
                      <div className="overflow-x-auto">
                        <table className="min-w-full divide-y divide-gray-200">
                          <thead className="bg-gray-50">
                            <tr>
                              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                Payment
                              </th>
                              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                Date
                              </th>
                              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                Method
                              </th>
                              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                Amount
                              </th>
                              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                Status
                              </th>
                              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                Actions
                              </th>
                            </tr>
                          </thead>
                          <tbody className="bg-white divide-y divide-gray-200">
                            {payments.map((payment) => (
                              <tr key={payment._id} className="hover:bg-gray-50">
                                <td className="px-6 py-4 whitespace-nowrap">
                                  <div>
                                    <p className="text-sm font-medium text-gray-900">
                                      {payment.paymentNumber}
                                    </p>
                                    <p className="text-sm text-gray-500">
                                      {payment.order?.orderNumber || 'N/A'}
                                    </p>
                                  </div>
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap">
                                  <p className="text-sm text-gray-900">
                                    {formatDate(payment.createdAt)}
                                  </p>
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap">
                                  <div className="flex items-center">
                                    {getPaymentMethodIcon(payment.paymentMethod)}
                                    <span className="ml-2 text-sm text-gray-900 capitalize">
                                      {payment.paymentMethod.replace('_', ' ')}
                                    </span>
                                  </div>
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap">
                                  <p className="text-sm font-medium text-gray-900">
                                    {formatCurrency(payment.total, payment.currency)}
                                  </p>
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap">
                                  <div className="flex items-center">
                                    {getStatusIcon(payment.status)}
                                    <span className={`ml-2 px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(payment.status)}`}>
                                      {payment.status.replace('_', ' ')}
                                    </span>
                                  </div>
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap">
                                  <div className="flex items-center space-x-2">
                                    <button
                                      onClick={() => {
                                        setSelectedPayment(payment);
                                        setShowPaymentDetails(true);
                                      }}
                                      className="text-blue-600 hover:text-blue-800"
                                      title="View Details"
                                    >
                                      <FaEye />
                                    </button>
                                    {payment.isRefundable && (
                                      <button
                                        onClick={() => {
                                          setSelectedPayment(payment);
                                          setShowRefundModal(true);
                                        }}
                                        className="text-red-600 hover:text-red-800"
                                        title="Process Refund"
                                      >
                                        <FaUndo />
                                      </button>
                                    )}
                                  </div>
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>

                      {/* Pagination */}
                      {pagination.totalPages > 1 && (
                        <div className="px-6 py-4 border-t border-gray-200">
                          <div className="flex items-center justify-between">
                            <div className="text-sm text-gray-700">
                              Showing page {pagination.currentPage} of {pagination.totalPages}
                            </div>
                            <div className="flex space-x-2">
                              <button
                                onClick={() => setPagination({ ...pagination, currentPage: pagination.currentPage - 1 })}
                                disabled={!pagination.hasPrevPage}
                                className="px-3 py-1 border border-gray-300 rounded disabled:opacity-50 disabled:cursor-not-allowed"
                              >
                                Previous
                              </button>
                              <button
                                onClick={() => setPagination({ ...pagination, currentPage: pagination.currentPage + 1 })}
                                disabled={!pagination.hasNextPage}
                                className="px-3 py-1 border border-gray-300 rounded disabled:opacity-50 disabled:cursor-not-allowed"
                              >
                                Next
                              </button>
                            </div>
                          </div>
                        </div>
                      )}
                    </>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Modals */}
      {showPaymentDetails && (
        <PaymentDetailsModal
          payment={selectedPayment}
          onClose={() => {
            setShowPaymentDetails(false);
            setSelectedPayment(null);
          }}
        />
      )}

      {showRefundModal && (
        <RefundModal
          payment={selectedPayment}
          onRefund={handleRefund}
          onClose={() => {
            setShowRefundModal(false);
            setSelectedPayment(null);
          }}
        />
      )}
    </div>
  );
};

export default PaymentManagement; 