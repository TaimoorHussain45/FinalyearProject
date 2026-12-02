import React, { useState, useEffect } from "react";
import axios from "axios";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { BASE_URL, Routes } from "../src/constant/api";
import { chartThemeColors } from "./adminStyles";
import { chartColors } from "../src/config/theme.js";
import { useTheme } from "../src/Context/ThemeContext";

const OrdersOverview = () => {
  const { isDarkMode } = useTheme();
  const chartTheme = isDarkMode ? chartThemeColors.dark : chartThemeColors.light;  const [sales, setSales] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchSales = async () => {
      setLoading(true);
      setError(null);
      try {
        const token = localStorage.getItem("token");
        const res = await axios.get(`${BASE_URL}${Routes.SALESANALYTICS}`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        setSales(res.data.sales || []);
      } catch (err) {
        setError("Failed to fetch sales analytics");
      } finally {
        setLoading(false);
      }
    };
    fetchSales();
  }, []);

  if (loading) {
    return <div className="p-8 text-center text-gray-600 dark:text-gray-400">Loading sales analytics...</div>;
  }
  if (error) {
    return <div className="p-8 text-center text-red-500">{error}</div>;
  }

  // Calculate stats
  const totalOrders = sales.reduce((sum, s) => sum + s.orderCount, 0);
  const totalRevenue = sales.reduce((sum, s) => sum + s.totalRevenue, 0);

  return (
    <div className="space-y-6">
      {/* Sales Analytics Chart */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6 border border-sem-border-default dark:border-sem-border-default-dark">
        <h3 className="text-lg font-semibold mb-4 text-gray-900 dark:text-gray-100">Sales Trend (Monthly)</h3>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={sales} margin={{ top: 20, right: 30, left: 0, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke={chartTheme.grid} />
            <XAxis dataKey="_id" stroke={chartTheme.axis} tick={{ fill: chartTheme.axis }} />
            <YAxis stroke={chartTheme.axis} tick={{ fill: chartTheme.axis }} />
            <Tooltip
              contentStyle={{
                backgroundColor: chartTheme.tooltipBg,
                border: `1px solid ${chartTheme.tooltipBorder}`,
                color: chartTheme.tooltipText,
              }}
            />
            <Line type="monotone" dataKey="totalRevenue" stroke={chartColors[0]} name="Revenue" />
            <Line type="monotone" dataKey="orderCount" stroke={chartColors[1]} name="Orders" />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Sales Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-4 border border-sem-border-default dark:border-sem-border-default-dark">
          <div className="text-center">
            <p className="text-2xl font-bold text-blue-600 dark:text-blue-400">{totalOrders}</p>
            <p className="text-sm text-gray-600 dark:text-gray-400">Total Orders</p>
          </div>
        </div>
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-4 border border-sem-border-default dark:border-sem-border-default-dark">
          <div className="text-center">
            <p className="text-2xl font-bold text-green-600 dark:text-green-400">$ {totalRevenue.toLocaleString()}</p>
            <p className="text-sm text-gray-600 dark:text-gray-400">Total Revenue</p>
          </div>
        </div>
      </div>
    </div>
  );
};
export default OrdersOverview;
