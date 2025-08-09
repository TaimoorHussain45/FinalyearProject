import { orderService, productService } from './apiService';

// Helper function to check admin access
const checkAdminAccess = () => {
  const userRole = localStorage.getItem('userRole');
  return userRole === 'admin';
};

// Chart configurations and data processing
export const chartService = {
  // Sales Analytics Charts
  getSalesData: async (period = '7d') => {
    try {
      // Check if user is admin before making admin API calls
      if (!checkAdminAccess()) {
        return []; // Return empty data for non-admin users
      }
      
      const response = await orderService.getAllOrders();
      const orders = response.orders || [];
      
      const now = new Date();
      const periods = {
        '7d': 7,
        '30d': 30,
        '90d': 90,
        '1y': 365
      };
      
      const days = periods[period] || 7;
      const startDate = new Date(now.getTime() - (days * 24 * 60 * 60 * 1000));
      
      // Filter orders by date range
      const filteredOrders = orders.filter(order => 
        new Date(order.createdAt) >= startDate
      );
      
      // Group by date
      const salesByDate = {};
      for (let i = 0; i < days; i++) {
        const date = new Date(now.getTime() - (i * 24 * 60 * 60 * 1000));
        const dateStr = date.toISOString().split('T')[0];
        salesByDate[dateStr] = {
          date: dateStr,
          sales: 0,
          orders: 0,
          revenue: 0
        };
      }
      
      filteredOrders.forEach(order => {
        const dateStr = new Date(order.createdAt).toISOString().split('T')[0];
        if (salesByDate[dateStr]) {
          salesByDate[dateStr].orders += 1;
          salesByDate[dateStr].revenue += order.total || 0;
          salesByDate[dateStr].sales += order.items?.reduce((sum, item) => sum + (item.quantity || 0), 0) || 0;
        }
      });
      
      return Object.values(salesByDate).reverse();
    } catch (error) {
      console.error('Error fetching sales data:', error);
      return [];
    }
  },

  // Product Performance Charts
  getProductPerformance: async () => {
    try {
      // Check if user is admin before making admin API calls
      if (!checkAdminAccess()) {
        return []; // Return empty data for non-admin users
      }
      
      const [ordersResponse, productsResponse] = await Promise.all([
        orderService.getAllOrders(),
        productService.getAllProducts()
      ]);
      
      const orders = ordersResponse.orders || [];
      const products = productsResponse.data || [];
      
      // Calculate product performance metrics
      const productStats = {};
      
      orders.forEach(order => {
        order.items?.forEach(item => {
          const productId = item.product?._id || item.product;
          if (!productStats[productId]) {
            productStats[productId] = {
              id: productId,
              name: item.product?.title || 'Unknown Product',
              sales: 0,
              revenue: 0,
              orders: 0
            };
          }
          productStats[productId].sales += item.quantity || 0;
          productStats[productId].revenue += (item.price || 0) * (item.quantity || 0);
          productStats[productId].orders += 1;
        });
      });
      
      // Sort by revenue and take top 10
      return Object.values(productStats)
        .sort((a, b) => b.revenue - a.revenue)
        .slice(0, 10);
    } catch (error) {
      console.error('Error fetching product performance:', error);
      return [];
    }
  },

  // Category Performance Charts
  getCategoryPerformance: async () => {
    try {
      // Check if user is admin before making admin API calls
      if (!checkAdminAccess()) {
        return []; // Return empty data for non-admin users
      }
      
      const [ordersResponse, productsResponse] = await Promise.all([
        orderService.getAllOrders(),
        productService.getAllProducts()
      ]);
      
      const orders = ordersResponse.orders || [];
      const products = productsResponse.data || [];
      
      // Create product lookup
      const productLookup = {};
      products.forEach(product => {
        productLookup[product._id] = product;
      });
      
      // Calculate category performance
      const categoryStats = {};
      
      orders.forEach(order => {
        order.items?.forEach(item => {
          const product = productLookup[item.product?._id || item.product];
          const category = product?.category || 'Unknown';
          
          if (!categoryStats[category]) {
            categoryStats[category] = {
              category,
              sales: 0,
              revenue: 0,
              orders: 0
            };
          }
          
          categoryStats[category].sales += item.quantity || 0;
          categoryStats[category].revenue += (item.price || 0) * (item.quantity || 0);
          categoryStats[category].orders += 1;
        });
      });
      
      return Object.values(categoryStats);
    } catch (error) {
      console.error('Error fetching category performance:', error);
      return [];
    }
  },

  // User Activity Charts
  getUserActivity: async () => {
    try {
      // Check if user is admin before making admin API calls
      if (!checkAdminAccess()) {
        return []; // Return empty data for non-admin users
      }
      
      const response = await orderService.getAllOrders();
      const orders = response.orders || [];
      
      const now = new Date();
      const last30Days = new Date(now.getTime() - (30 * 24 * 60 * 60 * 1000));
      
      // Filter orders from last 30 days
      const recentOrders = orders.filter(order => 
        new Date(order.createdAt) >= last30Days
      );
      
      // Group by day
      const activityByDay = {};
      for (let i = 0; i < 30; i++) {
        const date = new Date(now.getTime() - (i * 24 * 60 * 60 * 1000));
        const dateStr = date.toISOString().split('T')[0];
        activityByDay[dateStr] = {
          date: dateStr,
          orders: 0,
          users: new Set()
        };
      }
      
      recentOrders.forEach(order => {
        const dateStr = new Date(order.createdAt).toISOString().split('T')[0];
        if (activityByDay[dateStr]) {
          activityByDay[dateStr].orders += 1;
          activityByDay[dateStr].users.add(order.user?._id || 'anonymous');
        }
      });
      
      return Object.values(activityByDay).map(day => ({
        date: day.date,
        orders: day.orders,
        users: day.users.size
      })).reverse();
    } catch (error) {
      console.error('Error fetching user activity:', error);
      return [];
    }
  },

  // Revenue Analytics
  getRevenueAnalytics: async () => {
    try {
      // Check if user is admin before making admin API calls
      if (!checkAdminAccess()) {
        return { today: { orders: 0, revenue: 0, sales: 0 }, month: { orders: 0, revenue: 0, sales: 0 }, total: { orders: 0, revenue: 0, sales: 0, products: 0 } }; // Return empty data for non-admin users
      }
      
      const response = await orderService.getAllOrders();
      const orders = response.orders || [];
      
      const now = new Date();
      const currentMonth = now.getMonth();
      const currentYear = now.getFullYear();
      
      // Monthly revenue for current year
      const monthlyRevenue = new Array(12).fill(0);
      const monthlyOrders = new Array(12).fill(0);
      
      orders.forEach(order => {
        const orderDate = new Date(order.createdAt);
        if (orderDate.getFullYear() === currentYear) {
          const month = orderDate.getMonth();
          monthlyRevenue[month] += order.total || 0;
          monthlyOrders[month] += 1;
        }
      });
      
      const months = [
        'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
        'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'
      ];
      
      return months.map((month, index) => ({
        month,
        revenue: monthlyRevenue[index],
        orders: monthlyOrders[index]
      }));
    } catch (error) {
      console.error('Error fetching revenue analytics:', error);
      return [];
    }
  },

  // Real-time Dashboard Stats
  getDashboardStats: async () => {
    try {
      // Check if user is admin before making admin API calls
      const userRole = localStorage.getItem('userRole');
      console.log('getDashboardStats: userRole =', userRole);
      if (!checkAdminAccess()) {
        console.log('getDashboardStats: Access denied, returning empty data');
        return { today: { orders: 0, revenue: 0, sales: 0 }, month: { orders: 0, revenue: 0, sales: 0 }, total: { orders: 0, revenue: 0, sales: 0, products: 0 } }; // Return empty data for non-admin users
      }
      console.log('getDashboardStats: Admin access granted, fetching data...');
      
      const [ordersResponse, productsResponse] = await Promise.all([
        orderService.getAllOrders(),
        productService.getAllProducts()
      ]);
      
      console.log('getDashboardStats: ordersResponse =', ordersResponse);
      console.log('getDashboardStats: productsResponse =', productsResponse);
      
      const orders = ordersResponse.orders || [];
      const products = productsResponse.data || [];
      
      console.log('getDashboardStats: orders count =', orders.length);
      console.log('getDashboardStats: products count =', products.length);
      
      const now = new Date();
      const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
      const thisMonth = new Date(now.getFullYear(), now.getMonth(), 1);
      
      // Today's stats
      const todayOrders = orders.filter(order => 
        new Date(order.createdAt) >= today
      );
      
      // This month's stats
      const monthOrders = orders.filter(order => 
        new Date(order.createdAt) >= thisMonth
      );
      
      // Calculate metrics
      const todayRevenue = todayOrders.reduce((sum, order) => sum + (order.total || 0), 0);
      const monthRevenue = monthOrders.reduce((sum, order) => sum + (order.total || 0), 0);
      const totalRevenue = orders.reduce((sum, order) => sum + (order.total || 0), 0);
      
      const todaySales = todayOrders.reduce((sum, order) => 
        sum + (order.items?.reduce((itemSum, item) => itemSum + (item.quantity || 0), 0) || 0), 0
      );
      
      const monthSales = monthOrders.reduce((sum, order) => 
        sum + (order.items?.reduce((itemSum, item) => itemSum + (item.quantity || 0), 0) || 0), 0
      );
      
      const totalSales = orders.reduce((sum, order) => 
        sum + (order.items?.reduce((itemSum, item) => itemSum + (item.quantity || 0), 0) || 0), 0
      );
      
      console.log('getDashboardStats: Calculated values:');
      console.log('  - todayRevenue:', todayRevenue);
      console.log('  - monthRevenue:', monthRevenue);
      console.log('  - totalRevenue:', totalRevenue);
      console.log('  - totalSales:', totalSales);
      
      const result = {
        today: {
          orders: todayOrders.length,
          revenue: todayRevenue,
          sales: todaySales
        },
        month: {
          orders: monthOrders.length,
          revenue: monthRevenue,
          sales: monthSales
        },
        total: {
          orders: orders.length,
          revenue: totalRevenue,
          sales: totalSales,
          products: products.length
        }
      };
      
      console.log('getDashboardStats: Final result =', result);
      return result;
    } catch (error) {
      console.error('Error fetching dashboard stats:', error);
      return {
        today: { orders: 0, revenue: 0, sales: 0 },
        month: { orders: 0, revenue: 0, sales: 0 },
        total: { orders: 0, revenue: 0, sales: 0, products: 0 }
      };
    }
  },

  // Product-specific analytics
  getProductAnalytics: async (productId, period = '7d') => {
    try {
      // Check if user is admin before making admin API calls
      if (!checkAdminAccess()) {
        return []; // Return empty data for non-admin users
      }
      
      const response = await orderService.getAllOrders();
      const orders = response.orders || [];
      
      const now = new Date();
      const periods = {
        '7d': 7,
        '30d': 30,
        '90d': 90,
        '1y': 365
      };
      
      const days = periods[period] || 7;
      const startDate = new Date(now.getTime() - (days * 24 * 60 * 60 * 1000));
      
      // Filter orders by date range and product
      const filteredOrders = orders.filter(order => {
        const orderDate = new Date(order.createdAt);
        if (orderDate < startDate) return false;
        
        // Check if order contains the specific product
        return order.items?.some(item => 
          (item.product?._id || item.product) === productId
        );
      });
      
      // Group by date
      const productSalesByDate = {};
      for (let i = 0; i < days; i++) {
        const date = new Date(now.getTime() - (i * 24 * 60 * 60 * 1000));
        const dateStr = date.toISOString().split('T')[0];
        productSalesByDate[dateStr] = {
          date: dateStr,
          sales: 0,
          revenue: 0,
          orders: 0
        };
      }
      
      filteredOrders.forEach(order => {
        const dateStr = new Date(order.createdAt).toISOString().split('T')[0];
        if (productSalesByDate[dateStr]) {
          // Find the specific product in this order
          const productItem = order.items?.find(item => 
            (item.product?._id || item.product) === productId
          );
          
          if (productItem) {
            productSalesByDate[dateStr].sales += productItem.quantity || 0;
            productSalesByDate[dateStr].revenue += (productItem.price || 0) * (productItem.quantity || 0);
            productSalesByDate[dateStr].orders += 1;
          }
        }
      });
      
      return Object.values(productSalesByDate).reverse();
    } catch (error) {
      console.error('Error fetching product analytics:', error);
      return [];
    }
  }
}; 