import React, { useState, useEffect } from 'react';
import {
  LineChart, Line, AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,
  ComposedChart
} from 'recharts';
import { chartService } from '../../services/chartService';
import { chartColors } from '../../config/theme.js';

// Sales Trend Chart
export const SalesTrendChart = ({ period = '7d', height = 300 }) => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      const salesData = await chartService.getSalesData(period);
      setData(salesData);
      setLoading(false);
    };

    fetchData();
    const interval = setInterval(fetchData, 30000); // Refresh every 30 seconds

    return () => clearInterval(interval);
  }, [period]);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <ResponsiveContainer width="100%" height={height}>
      <ComposedChart data={data}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis 
          dataKey="date" 
          tickFormatter={(value) => new Date(value).toLocaleDateString()}
        />
        <YAxis yAxisId="left" />
        <YAxis yAxisId="right" orientation="right" />
        <Tooltip 
          labelFormatter={(value) => new Date(value).toLocaleDateString()}
          formatter={(value, name) => [
            name === 'revenue' ? `$ ${value.toFixed(2)}` : value,
            name === 'revenue' ? 'Revenue' : name === 'orders' ? 'Orders' : 'Sales'
          ]}
        />
        <Legend />
        <Area 
          yAxisId="left"
          type="monotone" 
          dataKey="revenue" 
          stroke={chartColors[0]} 
          fill={chartColors[0]} 
          fillOpacity={0.3}
          name="Revenue"
        />
        <Line 
          yAxisId="right"
          type="monotone" 
          dataKey="orders" 
          stroke={chartColors[1]} 
          strokeWidth={2}
          name="Orders"
        />
        <Bar 
          yAxisId="right"
          dataKey="sales" 
          fill={chartColors[2]} 
          opacity={0.7}
          name="Sales"
        />
      </ComposedChart>
    </ResponsiveContainer>
  );
};

// Product Performance Chart
export const ProductPerformanceChart = ({ height = 400 }) => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      const performanceData = await chartService.getProductPerformance();
      setData(performanceData);
      setLoading(false);
    };

    fetchData();
    const interval = setInterval(fetchData, 60000); // Refresh every minute

    return () => clearInterval(interval);
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <ResponsiveContainer width="100%" height={height}>
      <BarChart data={data} layout="horizontal">
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis type="number" />
        <YAxis type="category" dataKey="name" width={120} />
        <Tooltip 
          formatter={(value, name) => [
            name === 'revenue' ? `$ ${value.toFixed(2)}` : value,
            name === 'revenue' ? 'Revenue' : name === 'sales' ? 'Units Sold' : 'Orders'
          ]}
        />
        <Legend />
        <Bar dataKey="revenue" fill={chartColors[0]} name="Revenue" />
        <Bar dataKey="sales" fill={chartColors[1]} name="Sales" />
      </BarChart>
    </ResponsiveContainer>
  );
};

// Category Performance Chart
export const CategoryPerformanceChart = ({ height = 300 }) => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      const categoryData = await chartService.getCategoryPerformance();
      setData(categoryData);
      setLoading(false);
    };

    fetchData();
    const interval = setInterval(fetchData, 60000); // Refresh every minute

    return () => clearInterval(interval);
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <ResponsiveContainer width="100%" height={height}>
      <PieChart>
        <Pie
          data={data}
          cx="50%"
          cy="50%"
          labelLine={false}
          label={({ category, percent }) => `${category} ${(percent * 100).toFixed(0)}%`}
          outerRadius={80}
          fill={chartColors[0]}
          dataKey="revenue"
        >
          {data.map((entry, index) => (
            <Cell key={`cell-${index}`} fill={chartColors[index % chartColors.length]} />
          ))}
        </Pie>
        <Tooltip 
          formatter={(value, name) => [
            name === 'revenue' ? `$ ${value.toFixed(2)}` : value,
            name === 'revenue' ? 'Revenue' : name === 'sales' ? 'Sales' : 'Orders'
          ]}
        />
        <Legend />
      </PieChart>
    </ResponsiveContainer>
  );
};

// User Activity Chart
export const UserActivityChart = ({ height = 300 }) => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      const activityData = await chartService.getUserActivity();
      setData(activityData);
      setLoading(false);
    };

    fetchData();
    const interval = setInterval(fetchData, 30000); // Refresh every 30 seconds

    return () => clearInterval(interval);
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <ResponsiveContainer width="100%" height={height}>
      <AreaChart data={data}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis 
          dataKey="date" 
          tickFormatter={(value) => new Date(value).toLocaleDateString()}
        />
        <YAxis />
        <Tooltip 
          labelFormatter={(value) => new Date(value).toLocaleDateString()}
        />
        <Legend />
        <Area 
          type="monotone" 
          dataKey="orders" 
          stackId="1"
          stroke={chartColors[0]} 
          fill={chartColors[0]} 
          fillOpacity={0.6}
          name="Orders"
        />
        <Area 
          type="monotone" 
          dataKey="users" 
          stackId="2"
          stroke={chartColors[1]} 
          fill={chartColors[1]} 
          fillOpacity={0.6}
          name="Active Users"
        />
      </AreaChart>
    </ResponsiveContainer>
  );
};

// Revenue Analytics Chart
export const RevenueAnalyticsChart = ({ height = 300 }) => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      const revenueData = await chartService.getRevenueAnalytics();
      setData(revenueData);
      setLoading(false);
    };

    fetchData();
    const interval = setInterval(fetchData, 60000); // Refresh every minute

    return () => clearInterval(interval);
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <ResponsiveContainer width="100%" height={height}>
      <ComposedChart data={data}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="month" />
        <YAxis yAxisId="left" />
        <YAxis yAxisId="right" orientation="right" />
        <Tooltip 
          formatter={(value, name) => [
            name === 'revenue' ? `$ ${value.toFixed(2)}` : value,
            name === 'revenue' ? 'Revenue' : 'Orders'
          ]}
        />
        <Legend />
        <Bar 
          yAxisId="left"
          dataKey="revenue" 
          fill={chartColors[0]} 
          name="Revenue"
        />
        <Line 
          yAxisId="right"
          type="monotone" 
          dataKey="orders" 
          stroke={chartColors[1]} 
          strokeWidth={2}
          name="Orders"
        />
      </ComposedChart>
    </ResponsiveContainer>
  );
};

// Real-time Stats Cards
export const LiveStatsCards = () => {
  const [stats, setStats] = useState({
    today: { orders: 0, revenue: 0, sales: 0 },
    month: { orders: 0, revenue: 0, sales: 0 },
    total: { orders: 0, revenue: 0, sales: 0, products: 0 }
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      setLoading(true);
      console.log('LiveStatsCards: Fetching dashboard stats...');
      console.log('User role in localStorage:', localStorage.getItem('userRole'));
      const statsData = await chartService.getDashboardStats();
      console.log('LiveStatsCards: Received stats data:', statsData);
      setStats(statsData);
      setLoading(false);
    };

    fetchStats();
    const interval = setInterval(fetchStats, 15000); // Refresh every 15 seconds

    return () => clearInterval(interval);
  }, []);

  if (loading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {[...Array(4)].map((_, i) => (
          <div key={i} className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow animate-pulse">
            <div className="h-4 bg-gray-200 dark:bg-gray-600 rounded w-3/4 mb-2"></div>
            <div className="h-8 bg-gray-200 dark:bg-gray-600 rounded w-1/2"></div>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow">
        <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400 dark:text-gray-500">Today's Orders</h3>
        <p className="text-2xl font-bold text-blue-600">{stats.today.orders}</p>
        <p className="text-sm text-gray-600 dark:text-gray-400 dark:text-gray-500">$ {stats.today.revenue.toFixed(2)}</p>
      </div>
      
      <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow">
        <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400 dark:text-gray-500">This Month</h3>
        <p className="text-2xl font-bold text-green-600">{stats.month.orders}</p>
        <p className="text-sm text-gray-600 dark:text-gray-400 dark:text-gray-500">$ {stats.month.revenue.toFixed(2)}</p>
      </div>
      
      <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow">
        <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400 dark:text-gray-500">Total Revenue</h3>
        <p className="text-2xl font-bold text-purple-600">$ {stats.total.revenue.toFixed(2)}</p>
        <p className="text-sm text-gray-600 dark:text-gray-400 dark:text-gray-500">All time</p>
      </div>
      
      <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow">
        <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400 dark:text-gray-500">Total Products</h3>
        <p className="text-2xl font-bold text-orange-600">{stats.total.products}</p>
        <p className="text-sm text-gray-600 dark:text-gray-400 dark:text-gray-500">In catalog</p>
      </div>
    </div>
  );
};

// Product Analytics Chart for individual product pages
export const ProductAnalyticsChart = ({ productId, period = '7d', height = 300 }) => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      const productData = await chartService.getProductAnalytics(productId, period);
      setData(productData);
      setLoading(false);
    };

    if (productId) {
      fetchData();
      const interval = setInterval(fetchData, 30000); // Refresh every 30 seconds

      return () => clearInterval(interval);
    }
  }, [productId, period]);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (data.length === 0 || data.every(item => item.sales === 0 && item.revenue === 0)) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-center">
          <p className="text-gray-500 dark:text-gray-400 dark:text-gray-500 text-lg">No sales data available</p>
          <p className="text-gray-400 dark:text-gray-500 text-sm">This product hasn't been sold yet</p>
        </div>
      </div>
    );
  }

  return (
    <ResponsiveContainer width="100%" height={height}>
      <ComposedChart data={data}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis 
          dataKey="date" 
          tickFormatter={(value) => new Date(value).toLocaleDateString()}
        />
        <YAxis yAxisId="left" />
        <YAxis yAxisId="right" orientation="right" />
        <Tooltip 
          labelFormatter={(value) => new Date(value).toLocaleDateString()}
          formatter={(value, name) => [
            name === 'revenue' ? `$ ${value.toFixed(2)}` : value,
            name === 'revenue' ? 'Revenue' : name === 'orders' ? 'Orders' : 'Sales'
          ]}
        />
        <Legend />
        <Area 
          yAxisId="left"
          type="monotone" 
          dataKey="revenue" 
          stroke={chartColors[0]} 
          fill={chartColors[0]} 
          fillOpacity={0.3}
          name="Revenue"
        />
        <Line 
          yAxisId="right"
          type="monotone" 
          dataKey="orders" 
          stroke={chartColors[1]} 
          strokeWidth={2}
          name="Orders"
        />
        <Bar 
          yAxisId="right"
          dataKey="sales" 
          fill={chartColors[2]} 
          opacity={0.7}
          name="Sales"
        />
      </ComposedChart>
    </ResponsiveContainer>
  );
}; 