import axios from 'axios';
import { toast } from 'react-toastify';
import { BASE_URL, Routes } from '../constant/api';

// Create axios instance with default config
const api = axios.create({
  baseURL: BASE_URL,
  timeout: 10000,
});

// Request interceptor to add auth token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    console.log(`API Request to ${config.url} - Token present:`, !!token);
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
      console.log(`Authorization header set for ${config.url}`);
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor for error handling
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Don't redirect for cart endpoints when there's no token (normal for non-authenticated users)
      const isCartEndpoint = error.config?.url?.includes('/cart') || 
                            error.config?.url?.includes('/wishlist') ||
                            error.config?.url?.includes('/orders') ||
                            error.config?.url?.includes('/reviews');
      const hasToken = localStorage.getItem('token');
      const isPublicPage = ['/Shop', '/OurProducts', '/Men', '/Women', '/Child', '/', '/SignIn', '/SignUp'].includes(window.location.pathname);
      const isAdminRoute = ['/AdminPanel', '/DashboardOverview', '/ProductManagement', '/OrderManagement', '/OrdersOverview', '/SystemSettings', '/ManageFeedback', '/PromoCodeManagement'].includes(window.location.pathname);
      
      if (!hasToken && (isCartEndpoint || isPublicPage)) {
        // This is normal for non-authenticated users on public pages, just return the error
        return Promise.reject(error);
      }
      
      // Don't clear token for admin routes if user has token (might be a temporary server issue)
      if (isAdminRoute && hasToken) {
        console.log('Admin route 401 error - not clearing token immediately');
        return Promise.reject(error);
      }
      
      localStorage.removeItem('token');
      localStorage.removeItem('userRole');
      // Only redirect if not already on login page to prevent loops
      if (window.location.pathname !== '/SignIn' && window.location.pathname !== '/SignUp') {
        toast.error('Session expired. Please login again.');
        window.location.href = '/SignIn';
      }
    }
    return Promise.reject(error);
  }
);

// Auth Services
export const authService = {
  login: async (credentials) => {
    try {
      const response = await api.post(Routes.LOGIN, credentials);
      return response.data;
    } catch (error) {
      toast.error(error.response?.data?.message || 'Login failed');
      throw error;
    }
  },

  register: async (userData) => {
    try {
      const response = await api.post(Routes.REGISTER, userData);
      return response.data;
    } catch (error) {
      toast.error(error.response?.data?.message || 'Registration failed');
      throw error;
    }
  },

  getProfile: async () => {
    try {
      const response = await api.get(Routes.USERPROFILE);
      return response.data;
    } catch (error) {
      toast.error('Failed to fetch profile');
      throw error;
    }
  },

  forgotPassword: async (email) => {
    try {
      const response = await api.post(Routes.FORGOTPASSWORD, { email });
      return response.data;
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to send reset email');
      throw error;
    }
  },

  resetPassword: async (token, password) => {
    try {
      const response = await api.post(Routes.RESETPASSWORD, { token, password });
      return response.data;
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to reset password');
      throw error;
    }
  },
};

// Product Services
export const productService = {
  getAllProducts: async (params = {}) => {
    try {
      const response = await api.get(Routes.GETALLPRODUCTS, { params });
      return response.data;
    } catch (error) {
      toast.error('Failed to fetch products');
      throw error;
    }
  },

  getProductById: async (id) => {
    try {
      const response = await api.get(`${Routes.GETPRODUCTBYID}/${id}`);
      return response.data;
    } catch (error) {
      toast.error('Failed to fetch product details');
      throw error;
    }
  },

  addProduct: async (productData) => {
    try {
      const response = await api.post(Routes.ADDPRODUCT, productData);
      toast.success('Product added successfully');
      return response.data;
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to add product');
      throw error;
    }
  },

  updateProduct: async (id, productData) => {
    try {
      const response = await api.put(`${Routes.UPDATEPRODUCT}/${id}`, productData);
      toast.success('Product updated successfully');
      return response.data;
    } catch (error) {
      toast.error('Failed to update product');
      throw error;
    }
  },

  deleteProduct: async (id) => {
    try {
      const response = await api.delete(`${Routes.DELETEPRODUCT}/${id}`);
      toast.success('Product deleted successfully');
      return response.data;
    } catch (error) {
      toast.error('Failed to delete product');
      throw error;
    }
  },

  uploadImage: async (imageFile) => {
    try {
      const formData = new FormData();
      formData.append('image', imageFile);
      const response = await api.post(Routes.UPLOADIMAGE, formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      return response.data;
    } catch (error) {
      toast.error('Failed to upload image');
      throw error;
    }
  },

  getFeaturedProducts: async () => {
    try {
      const response = await api.get(Routes.FEATUREDPRODUCTS);
      return response.data;
    } catch (error) {
      toast.error('Failed to fetch featured products');
      throw error;
    }
  },

  getNewProducts: async () => {
    try {
      const response = await api.get(Routes.NEWPRODUCTS);
      return response.data;
    } catch (error) {
      toast.error('Failed to fetch new products');
      throw error;
    }
  },

  getTopSellingProducts: async () => {
    try {
      const response = await api.get(Routes.TOPSELLINGPRODUCTS);
      return response.data;
    } catch (error) {
      toast.error('Failed to fetch top selling products');
      throw error;
    }
  },

  updateStock: async (productId, size, quantity) => {
    try {
      const response = await api.put(Routes.UPDATESTOCK, { productId, size, quantity });
      toast.success('Stock updated successfully');
      return response.data;
    } catch (error) {
      toast.error('Failed to update stock');
      throw error;
    }
  },
};

// Order Services
export const orderService = {
  createOrder: async (orderData) => {
    try {
      const response = await api.post(Routes.ORDERS, orderData);
      return response.data;
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to create order');
      throw error;
    }
  },

  getMyOrders: async (params = {}) => {
    try {
      const response = await api.get(Routes.MYORDERS, { params });
      return response.data;
    } catch (error) {
      toast.error('Failed to fetch orders');
      throw error;
    }
  },

  getOrderById: async (orderId) => {
    try {
      const response = await api.get(`${Routes.ORDER}/${orderId}`);
      return response.data;
    } catch (error) {
      toast.error('Failed to fetch order details');
      throw error;
    }
  },

  getOrderStats: async () => {
    try {
      const response = await api.get(Routes.ORDERSTATS);
      return response.data;
    } catch (error) {
      toast.error('Failed to fetch order statistics');
      throw error;
    }
  },

  cancelOrder: async (orderId, reason, notes) => {
    try {
      const response = await api.post(`${Routes.CANCELORDER}/${orderId}/cancel`, { reason, notes });
      toast.success('Order cancelled successfully');
      return response.data;
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to cancel order');
      throw error;
    }
  },

  markNotificationsRead: async (orderId, notificationIds) => {
    try {
      const response = await api.put(`${Routes.ORDERNOTIFICATIONS}/${orderId}/notifications/read`, { notificationIds });
      return response.data;
    } catch (error) {
      toast.error('Failed to mark notifications as read');
      throw error;
    }
  },

  // Admin Order Services
  getAllOrders: async (params = {}) => {
    try {
      const response = await api.get(Routes.ADMINORDERS, { params });
      return response.data;
    } catch (error) {
      toast.error('Failed to fetch all orders');
      throw error;
    }
  },

  getOrderAnalytics: async (period = '30d') => {
    try {
      const response = await api.get(Routes.ORDERANALYTICS, { params: { period } });
      return response.data;
    } catch (error) {
      toast.error('Failed to fetch order analytics');
      throw error;
    }
  },

  updateOrderStatus: async (orderId, statusData) => {
    try {
      const response = await api.put(`${Routes.ADMINORDERSTATUS}/${orderId}/status`, statusData);
      toast.success('Order status updated successfully');
      return response.data;
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to update order status');
      throw error;
    }
  },

  modifyOrder: async (orderId, modificationData) => {
    try {
      const response = await api.put(`${Routes.ADMINORDERMODIFY}/${orderId}/modify`, modificationData);
      toast.success('Order modified successfully');
      return response.data;
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to modify order');
      throw error;
    }
  },

  updateOrderTracking: async (orderId, trackingData) => {
    try {
      const response = await api.put(`${Routes.ADMINORDERTRACKING}/${orderId}/tracking`, trackingData);
      toast.success('Tracking information updated successfully');
      return response.data;
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to update tracking information');
      throw error;
    }
  },
};

// Inventory Services
export const inventoryService = {
  getInventoryOverview: async () => {
    try {
      const response = await api.get(Routes.INVENTORYOVERVIEW);
      return response.data;
    } catch (error) {
      toast.error('Failed to fetch inventory overview');
      throw error;
    }
  },

  getInventoryAnalytics: async (period = '30d') => {
    try {
      const response = await api.get(Routes.INVENTORYANALYTICS, { params: { period } });
      return response.data;
    } catch (error) {
      toast.error('Failed to fetch inventory analytics');
      throw error;
    }
  },

  exportInventoryReport: async (format = 'json', includeHistory = false) => {
    try {
      const response = await api.get(Routes.INVENTORYEXPORT, { 
        params: { format, includeHistory },
        responseType: format === 'csv' ? 'blob' : 'json'
      });
      return response.data;
    } catch (error) {
      toast.error('Failed to export inventory report');
      throw error;
    }
  },

  getLowStockProducts: async (params = {}) => {
    try {
      const response = await api.get(Routes.LOWSTOCKPRODUCTS, { params });
      return response.data;
    } catch (error) {
      toast.error('Failed to fetch low stock products');
      throw error;
    }
  },

  getOutOfStockProducts: async (params = {}) => {
    try {
      const response = await api.get(Routes.OUTOFSTOCKPRODUCTS, { params });
      return response.data;
    } catch (error) {
      toast.error('Failed to fetch out of stock products');
      throw error;
    }
  },

  updateProductStock: async (stockData) => {
    try {
      const response = await api.put(Routes.UPDATEPRODUCTSTOCK, stockData);
      toast.success('Stock updated successfully');
      return response.data;
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to update stock');
      throw error;
    }
  },

  bulkUpdateStock: async (updates) => {
    try {
      const response = await api.put(Routes.BULKUPDATESTOCK, { updates });
      toast.success('Bulk stock update completed');
      return response.data;
    } catch (error) {
      toast.error('Failed to perform bulk stock update');
      throw error;
    }
  },

  getStockHistory: async (productId, params = {}) => {
    try {
      const response = await api.get(`${Routes.STOCKHISTORY}/${productId}`, { params });
      return response.data;
    } catch (error) {
      toast.error('Failed to fetch stock history');
      throw error;
    }
  },

  getInventoryAlerts: async (params = {}) => {
    try {
      const response = await api.get(Routes.INVENTORYALERTS, { params });
      return response.data;
    } catch (error) {
      toast.error('Failed to fetch inventory alerts');
      throw error;
    }
  },

  resolveInventoryAlert: async (productId, variantId, alertId) => {
    try {
      const response = await api.put(`${Routes.RESOLVEALERT}/${productId}/${variantId}/${alertId}/resolve`);
      toast.success('Alert resolved successfully');
      return response.data;
    } catch (error) {
      toast.error('Failed to resolve alert');
      throw error;
    }
  },

  setInventoryThresholds: async (thresholdData) => {
    try {
      const response = await api.put(Routes.SETINVENTORYTHRESHOLDS, thresholdData);
      toast.success('Inventory thresholds updated successfully');
      return response.data;
    } catch (error) {
      toast.error('Failed to update inventory thresholds');
      throw error;
    }
  },
};

// Payment Services
export const paymentService = {
  createPaymentIntent: async (paymentData) => {
    try {
      const response = await api.post(Routes.CREATEPAYMENTINTENT, paymentData);
      return response.data;
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to create payment intent');
      throw error;
    }
  },

  confirmPayment: async (paymentData) => {
    try {
      const response = await api.post(Routes.CONFIRMPAYMENT, paymentData);
      toast.success('Payment confirmed successfully');
      return response.data;
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to confirm payment');
      throw error;
    }
  },

  getUserPayments: async (params = {}) => {
    try {
      const response = await api.get(Routes.GETUSERPAYMENTS, { params });
      return response.data;
    } catch (error) {
      toast.error('Failed to fetch payments');
      throw error;
    }
  },

  getPaymentById: async (paymentId) => {
    try {
      const response = await api.get(`${Routes.GETPAYMENTBYID}/${paymentId}`);
      return response.data;
    } catch (error) {
      toast.error('Failed to fetch payment details');
      throw error;
    }
  },

  processRefund: async (paymentId, refundData) => {
    try {
      const response = await api.post(`${Routes.PROCESSREFUND}/${paymentId}/refund`, refundData);
      toast.success('Refund processed successfully');
      return response.data;
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to process refund');
      throw error;
    }
  },

  cancelPayment: async (paymentId, cancelData) => {
    try {
      const response = await api.post(`${Routes.CANCELPAYMENT}/${paymentId}/cancel`, cancelData);
      toast.success('Payment cancelled successfully');
      return response.data;
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to cancel payment');
      throw error;
    }
  },

  getPaymentStats: async () => {
    try {
      const response = await api.get(Routes.GETPAYMENTSTATS);
      return response.data;
    } catch (error) {
      toast.error('Failed to fetch payment statistics');
      throw error;
    }
  },

  getPaymentAnalytics: async (period = '30d') => {
    try {
      const response = await api.get(Routes.GETPAYMENTANALYTICS, { params: { period } });
      return response.data;
    } catch (error) {
      toast.error('Failed to fetch payment analytics');
      throw error;
    }
  },

  // Admin Payment Services
  getAllPayments: async (params = {}) => {
    try {
      const response = await api.get(Routes.GETALLPAYMENTS, { params });
      return response.data;
    } catch (error) {
      toast.error('Failed to fetch all payments');
      throw error;
    }
  },

  adminPaymentAnalytics: async (period = '30d') => {
    try {
      const response = await api.get(Routes.ADMINPAYMENTANALYTICS, { params: { period } });
      return response.data;
    } catch (error) {
      toast.error('Failed to fetch admin payment analytics');
      throw error;
    }
  },

  adminProcessRefund: async (paymentId, refundData) => {
    try {
      const response = await api.post(`${Routes.ADMINPROCESSREFUND}/${paymentId}/refund`, refundData);
      toast.success('Admin refund processed successfully');
      return response.data;
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to process admin refund');
      throw error;
    }
  },
};

// Notification Services
export const notificationService = {
  getUserNotifications: async (params = {}) => {
    try {
      const response = await api.get(Routes.GETUSERNOTIFICATIONS, { params });
      return response.data;
    } catch (error) {
      toast.error('Failed to fetch notifications');
      throw error;
    }
  },

  getNotificationById: async (notificationId) => {
    try {
      const response = await api.get(`${Routes.GETNOTIFICATIONBYID}/${notificationId}`);
      return response.data;
    } catch (error) {
      toast.error('Failed to fetch notification details');
      throw error;
    }
  },

  markNotificationAsRead: async (notificationIds) => {
    try {
      const response = await api.post(Routes.MARKNOTIFICATIONREAD, { notificationIds });
      return response.data;
    } catch (error) {
      toast.error('Failed to mark notifications as read');
      throw error;
    }
  },

  archiveNotifications: async (notificationIds) => {
    try {
      const response = await api.post(Routes.ARCHIVENOTIFICATIONS, { notificationIds });
      return response.data;
    } catch (error) {
      toast.error('Failed to archive notifications');
      throw error;
    }
  },

  getNotificationStats: async () => {
    try {
      const response = await api.get(Routes.GETNOTIFICATIONSTATS);
      return response.data;
    } catch (error) {
      toast.error('Failed to fetch notification statistics');
      throw error;
    }
  },

  deleteNotification: async (notificationId) => {
    try {
      const response = await api.delete(`${Routes.DELETENOTIFICATION}/${notificationId}`);
      toast.success('Notification deleted successfully');
      return response.data;
    } catch (error) {
      toast.error('Failed to delete notification');
      throw error;
    }
  },

  // Admin Notification Services
  getAllNotifications: async (params = {}) => {
    try {
      const response = await api.get(Routes.GETALLNOTIFICATIONS, { params });
      return response.data;
    } catch (error) {
      toast.error('Failed to fetch all notifications');
      throw error;
    }
  },

  createNotification: async (notificationData) => {
    try {
      const response = await api.post(Routes.CREATENOTIFICATION, notificationData);
      toast.success('Notification created successfully');
      return response.data;
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to create notification');
      throw error;
    }
  },

  createBulkNotifications: async (notificationsData) => {
    try {
      const response = await api.post(Routes.CREATEBULKNOTIFICATIONS, notificationsData);
      toast.success('Bulk notifications created successfully');
      return response.data;
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to create bulk notifications');
      throw error;
    }
  },

  deleteExpiredNotifications: async () => {
    try {
      const response = await api.delete(Routes.DELETEEXPIREDNOTIFICATIONS);
      toast.success('Expired notifications deleted successfully');
      return response.data;
    } catch (error) {
      toast.error('Failed to delete expired notifications');
      throw error;
    }
  },
};

// Return Services
export const returnService = {
  createReturnRequest: async (returnData) => {
    try {
      const response = await api.post(Routes.CREATERETURNREQUEST, returnData);
      toast.success('Return request submitted successfully');
      return response.data;
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to submit return request');
      throw error;
    }
  },

  getUserReturns: async (params = {}) => {
    try {
      const response = await api.get(Routes.GETUSERRETURNS, { params });
      return response.data;
    } catch (error) {
      toast.error('Failed to fetch returns');
      throw error;
    }
  },

  getReturnStats: async () => {
    try {
      const response = await api.get(Routes.GETRETURNSTATS);
      return response.data;
    } catch (error) {
      toast.error('Failed to fetch return statistics');
      throw error;
    }
  },

  getReturnById: async (returnId) => {
    try {
      const response = await api.get(`${Routes.GETRETURNBYID}/${returnId}`);
      return response.data;
    } catch (error) {
      toast.error('Failed to fetch return details');
      throw error;
    }
  },

  cancelReturnRequest: async (returnId, cancelData) => {
    try {
      const response = await api.post(`${Routes.CANCELRETURNREQUEST}/${returnId}/cancel`, cancelData);
      toast.success('Return request cancelled successfully');
      return response.data;
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to cancel return request');
      throw error;
    }
  },

  // Admin Return Services
  getAllReturns: async (params = {}) => {
    try {
      const response = await api.get(Routes.GETALLRETURNS, { params });
      return response.data;
    } catch (error) {
      toast.error('Failed to fetch all returns');
      throw error;
    }
  },

  getUrgentReturns: async () => {
    try {
      const response = await api.get(Routes.GETURGENTRETURNS);
      return response.data;
    } catch (error) {
      toast.error('Failed to fetch urgent returns');
      throw error;
    }
  },

  approveReturn: async (returnId, approveData) => {
    try {
      const response = await api.put(`${Routes.APPROVERETURN}/${returnId}/approve`, approveData);
      toast.success('Return approved successfully');
      return response.data;
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to approve return');
      throw error;
    }
  },

  rejectReturn: async (returnId, rejectData) => {
    try {
      const response = await api.put(`${Routes.REJECTRETURN}/${returnId}/reject`, rejectData);
      toast.success('Return rejected successfully');
      return response.data;
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to reject return');
      throw error;
    }
  },

  markReturnAsReceived: async (returnId, receiveData) => {
    try {
      const response = await api.put(`${Routes.MARKRETURNRECEIVED}/${returnId}/receive`, receiveData);
      toast.success('Return marked as received successfully');
      return response.data;
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to mark return as received');
      throw error;
    }
  },

  processReturn: async (returnId, processData) => {
    try {
      const response = await api.put(`${Routes.PROCESSRETURN}/${returnId}/process`, processData);
      toast.success('Return processed successfully');
      return response.data;
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to process return');
      throw error;
    }
  },

  completeReturn: async (returnId, completeData) => {
    try {
      const response = await api.put(`${Routes.COMPLETERETURN}/${returnId}/complete`, completeData);
      toast.success('Return completed successfully');
      return response.data;
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to complete return');
      throw error;
    }
  },

  updateReturnPriority: async (returnId, priorityData) => {
    try {
      const response = await api.put(`${Routes.UPDATERETURNPRIORITY}/${returnId}/priority`, priorityData);
      toast.success('Return priority updated successfully');
      return response.data;
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to update return priority');
      throw error;
    }
  },

  generateReturnShippingLabel: async (returnId, labelData) => {
    try {
      const response = await api.post(`${Routes.GENERATERETURNSHIPPINGLABEL}/${returnId}/shipping-label`, labelData);
      toast.success('Return shipping label generated successfully');
      return response.data;
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to generate shipping label');
      throw error;
    }
  },
};

// Marketing Services - Campaign Management
export const marketingService = {
  createCampaign: async (campaignData) => {
    try {
      const response = await api.post(Routes.CREATECAMPAIGN, campaignData);
      toast.success('Campaign created successfully');
      return response.data;
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to create campaign');
      throw error;
    }
  },

  getAllCampaigns: async (params = {}) => {
    try {
      const response = await api.get(Routes.GETALLCAMPAIGNS, { params });
      return response.data;
    } catch (error) {
      toast.error('Failed to fetch campaigns');
      throw error;
    }
  },

  getCampaignById: async (campaignId) => {
    try {
      const response = await api.get(`${Routes.GETCAMPAIGNBYID}/${campaignId}`);
      return response.data;
    } catch (error) {
      toast.error('Failed to fetch campaign details');
      throw error;
    }
  },

  updateCampaign: async (campaignId, campaignData) => {
    try {
      const response = await api.put(`${Routes.UPDATECAMPAIGN}/${campaignId}`, campaignData);
      toast.success('Campaign updated successfully');
      return response.data;
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to update campaign');
      throw error;
    }
  },

  deleteCampaign: async (campaignId) => {
    try {
      const response = await api.delete(`${Routes.DELETECAMPAIGN}/${campaignId}`);
      toast.success('Campaign deleted successfully');
      return response.data;
    } catch (error) {
      toast.error('Failed to delete campaign');
      throw error;
    }
  },

  activateCampaign: async (campaignId, activateData) => {
    try {
      const response = await api.post(`${Routes.ACTIVATECAMPAIGN}/${campaignId}/activate`, activateData);
      toast.success('Campaign activated successfully');
      return response.data;
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to activate campaign');
      throw error;
    }
  },

  getCampaignStats: async () => {
    try {
      const response = await api.get(Routes.GETCAMPAIGNSTATS);
      return response.data;
    } catch (error) {
      toast.error('Failed to fetch campaign statistics');
      throw error;
    }
  },

  executeCampaign: async (campaignId) => {
    try {
      const response = await api.post(`${Routes.EXECUTECAMPAIGN}/${campaignId}/execute`);
      toast.success('Campaign executed successfully');
      return response.data;
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to execute campaign');
      throw error;
    }
  },
};

// Marketing Services - Loyalty Program
export const loyaltyService = {
  createLoyaltyProgram: async (userId) => {
    try {
      const response = await api.post(`${Routes.CREATELOYALTYPROGRAM}/${userId}`);
      toast.success('Loyalty program created successfully');
      return response.data;
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to create loyalty program');
      throw error;
    }
  },

  getUserLoyaltyProgram: async () => {
    try {
      const response = await api.get(Routes.GETUSERLOYALTYPROGRAM);
      return response.data;
    } catch (error) {
      toast.error('Failed to fetch loyalty program');
      throw error;
    }
  },

  addPoints: async (userId, pointsData) => {
    try {
      const response = await api.post(`${Routes.ADDPOINTS}/${userId}/points`, pointsData);
      toast.success('Points added successfully');
      return response.data;
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to add points');
      throw error;
    }
  },

  redeemPoints: async (redeemData) => {
    try {
      const response = await api.post(Routes.REDEEMPOINTS, redeemData);
      toast.success('Points redeemed successfully');
      return response.data;
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to redeem points');
      throw error;
    }
  },

  getLoyaltyStats: async () => {
    try {
      const response = await api.get(Routes.GETLOYALTYSTATS);
      return response.data;
    } catch (error) {
      toast.error('Failed to fetch loyalty statistics');
      throw error;
    }
  },
};

// Marketing Services - Shopping Experience
export const shoppingExperienceService = {
  trackActivity: async (activityData) => {
    try {
      const response = await api.post(Routes.TRACKACTIVITY, activityData);
      return response.data;
    } catch (error) {
      console.error('Failed to track activity:', error);
      throw error;
    }
  },

  startSession: async (sessionData) => {
    try {
      const response = await api.post(Routes.STARTSESSION, sessionData);
      return response.data;
    } catch (error) {
      console.error('Failed to start session:', error);
      throw error;
    }
  },

  endSession: async (endSessionData) => {
    try {
      const response = await api.post(Routes.ENDSESSION, endSessionData);
      return response.data;
    } catch (error) {
      console.error('Failed to end session:', error);
      throw error;
    }
  },

  getUserShoppingExperience: async () => {
    try {
      const response = await api.get(Routes.GETUSERSHOPPINGEXPERIENCE);
      return response.data;
    }  catch (error) {
      toast.error('Failed to fetch shopping experience');
      throw error;
    }
  },

  getShoppingExperienceStats: async () => {
    try {
      const response = await api.get(Routes.GETSHOPPINGEXPERIENCESTATS);
      return response.data;
    } catch (error) {
      toast.error('Failed to fetch shopping experience statistics');
      throw error;
    }
  },

  generateRecommendations: async () => {
    try {
      const response = await api.post(Routes.GENERATERECOMMENDATIONS);
      toast.success('Recommendations generated successfully');
      return response.data;
    } catch (error) {
      toast.error('Failed to generate recommendations');
      throw error;
    }
  },
};

// Review Services
export const reviewService = {
  addReview: async (reviewData) => {
    try {
      const response = await api.post(Routes.ADDREVIEW, reviewData);
      toast.success('Review added successfully');
      return response.data;
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to add review');
      throw error;
    }
  },

  getProductReviews: async (productId) => {
    try {
      const response = await api.get(`${Routes.GETPRODUCTREVIEWS}/${productId}`);
      return response.data;
    } catch (error) {
      toast.error('Failed to fetch product reviews');
      throw error;
    }
  },

  getMyReviews: async () => {
    try {
      const response = await api.get(Routes.GETMYREVIEWS);
      return response.data;
    } catch (error) {
      toast.error('Failed to fetch your reviews');
      throw error;
    }
  },

  deleteReview: async (id) => {
    try {
      const response = await api.delete(`${Routes.DELETEREVIEW}/${id}`);
      toast.success('Review deleted successfully');
      return response.data;
    } catch (error) {
      toast.error('Failed to delete review');
      throw error;
    }
  },
};

// Wishlist Services
export const wishlistService = {
  getWishlist: async () => {
    try {
      const response = await api.get(Routes.GETWISHLIST);
      return response.data;
    } catch (error) {
      toast.error('Failed to fetch wishlist');
      throw error;
    }
  },

  addToWishlist: async (productId) => {
    try {
      const response = await api.post(Routes.ADDTOWISHLIST, { productId });
      toast.success('Added to wishlist');
      return response.data;
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to add to wishlist');
      throw error;
    }
  },

  removeFromWishlist: async (productId) => {
    try {
      const response = await api.delete(`${Routes.REMOVEFROMWISHLIST}/${productId}`);
      toast.success('Removed from wishlist');
      return response.data;
    } catch (error) {
      toast.error('Failed to remove from wishlist');
      throw error;
    }
  },

  checkWishlistItem: async (productId) => {
    try {
      const response = await api.get(`${Routes.CHECKWISHLISTITEM}/${productId}`);
      return response.data;
    } catch (error) {
      console.error('Failed to check wishlist item:', error);
      return { isInWishlist: false };
    }
  },

  clearWishlist: async () => {
    try {
      const response = await api.delete(Routes.CLEARWISHLIST);
      toast.success('Wishlist cleared');
      return response.data;
    } catch (error) {
      toast.error('Failed to clear wishlist');
      throw error;
    }
  },
};

// Cart Services
export const cartService = {
  getCart: async () => {
    try {
      const response = await api.get(Routes.CART);
      return response.data;
    } catch (error) {
      // Remove or comment out the toast for 'Failed to fetch cart'
      // toast.error('Failed to fetch cart');
      throw error;
    }
  },

  addToCart: async (cartItem) => {
    try {
      const token = localStorage.getItem('token');
      if (!token) {
        toast.error('Please login to add items to cart');
        window.location.href = '/SignIn';
        return;
      }
      const response = await api.post(Routes.ADDTOCART, cartItem);
      toast.success('Added to cart');
      return response.data;
    }  catch (error) {
      if (error.response?.status === 401) {
        toast.error('Please login to add items to cart');
        window.location.href = '/SignIn';
      } else {
        toast.error(error.response?.data?.message || 'Failed to add to cart');
      }
      throw error;
    }
  },

  removeFromCart: async (itemId) => {
    try {
      const response = await api.delete(`${Routes.REMOVEFROMCART}/${itemId}`);
      toast.success('Removed from cart');
      return response.data;
    } catch (error) {
      toast.error('Failed to remove from cart');
      throw error;
    }
  },

  clearCart: async () => {
    try {
      const response = await api.delete(Routes.CLEARCART);
      return response.data;
    } catch (error) {
      toast.error('Failed to clear cart');
      throw error;
    }
  },
};

// Promo Code Services
export const promoCodeService = {
  validatePromoCode: async (code, subtotal) => {
    try {
      const response = await api.post(Routes.VALIDATEPROMOCODE, { code, subtotal });
      return response.data;
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to validate promo code');
      throw error;
    }
  },

  createPromoCode: async (promoData) => {
    try {
      const response = await api.post(Routes.CREATEPROMOCODE, promoData);
      toast.success('Promo code created successfully');
      return response.data;
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to create promo code');
      throw error;
    }
  },

  getAllPromoCodes: async () => {
    try {
      const response = await api.get(Routes.GETALLPROMOCODES);
      return response.data;
    } catch (error) {
      toast.error('Failed to fetch promo codes');
      throw error;
    }
  },

  updatePromoCode: async (id, updateData) => {
    try {
      const response = await api.put(`${Routes.UPDATEPROMOCODE}/${id}`, updateData);
      toast.success('Promo code updated successfully');
      return response.data;
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to update promo code');
      throw error;
    }
  },

  deletePromoCode: async (id) => {
    try {
      const response = await api.delete(`${Routes.DELETEPROMOCODE}/${id}`);
      toast.success('Promo code deleted successfully');
      return response.data;
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to delete promo code');
      throw error;
    }
  },
};

// Admin Services
export const adminService = {
  getAdminStats: async () => {
    try {
      const response = await api.get(Routes.ADMINSTATS);
      return response.data;
    } catch (error) {
      toast.error('Failed to fetch admin statistics');
      throw error;
    }
  },

  getAllUsers: async (params = {}) => {
    try {
      const response = await api.get(Routes.ADMINUSERS, { params });
      return response.data;
    } catch (error) {
      toast.error('Failed to fetch all users');
      throw error;
    }
  },

  getAdminActivity: async (params = {}) => {
    try {
      const response = await api.get(Routes.ADMINACTIVITY, { params });
      return response.data;
    } catch (error) {
      toast.error('Failed to fetch admin activity');
      throw error;
    }
  },

  getSystemSettings: async () => {
    try {
      const response = await api.get(Routes.ADMINSETTINGS);
      return response.data;
    } catch (error) {
      toast.error('Failed to fetch system settings');
      throw error;
    }
  },

  updateSystemSettings: async (settingsData) => {
    try {
      const response = await api.put(Routes.ADMINSETTINGS, settingsData);
      toast.success('System settings updated successfully');
      return response.data;
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to update system settings');
      throw error;
    }
  },

  getSalesAnalytics: async (period = '30d') => {
    try {
      const response = await api.get(Routes.SALESANALYTICS, { params: { period } });
      return response.data;
    } catch (error) {
      toast.error('Failed to fetch sales analytics');
      throw error;
    }
  },

  getAllFeedback: async (params = {}) => {
    try {
      const response = await api.get(Routes.ADMINFEEDBACK, { params });
      return response.data;
    } catch (error) {
      toast.error('Failed to fetch all feedback');
      throw error;
    }
  },

  updateFeedbackStatus: async (feedbackId, statusData) => {
    try {
      const response = await api.put(`${Routes.ADMINFEEDBACK}/${feedbackId}`, statusData);
      toast.success('Feedback status updated successfully');
      return response.data;
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to update feedback status');
      throw error;
    }
  },

  deleteFeedback: async (feedbackId) => {
    try {
      const response = await api.delete(`${Routes.ADMINFEEDBACK}/${feedbackId}`);
      toast.success('Feedback deleted successfully');
      return response.data;
    } catch (error) {
      toast.error('Failed to delete feedback');
      throw error;
    }
  },
};

export default api; 