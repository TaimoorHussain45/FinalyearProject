import { useState, useEffect } from "react";
import { Search, UserPlus, Mail, Calendar } from "react-feather";
import { toast } from "react-toastify";
import { adminService } from "../src/services/apiService";
import { withInFlightGuard } from "../src/utils/inFlightGuard";
import { adminInput, adminCardHeader, adminTableRow, adminTableHeader } from "./adminStyles";

export const UsersOverview = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [userStats, setUserStats] = useState({
    total: 0,
    active: 0,
    inactive: 0,
    admins: 0,
    totalSpent: 0,
  });

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      setLoading(true);
      const response = await adminService.getAllUsers();
      if (response.success) {
        setUsers(response.users || []);
        calculateUserStats(response.users || []);
      }
    } catch (error) {
      console.error('Error fetching users:', error);
      toast.error('Failed to fetch users');
    } finally {
      setLoading(false);
    }
  };

  const calculateUserStats = (userList) => {
    const stats = {
      total: userList.length,
      active: userList.filter(user => user.isActive !== false).length,
      inactive: userList.filter(user => user.isActive === false).length,
      admins: userList.filter(user => user.role === 'admin').length,
      totalSpent: userList.reduce((sum, user) => sum + (user.totalSpent || 0), 0),
    };
    setUserStats(stats);
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "active":
        return "bg-green-100 dark:bg-green-900/40 text-green-800 dark:text-green-300";
      case "inactive":
        return "bg-yellow-100 dark:bg-yellow-900/40 text-yellow-800 dark:text-yellow-300";
      case "suspended":
        return "bg-red-100 dark:bg-red-900/40 text-red-800 dark:text-red-300";
      default:
        return "bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-100";
    }
  };

  const getRoleColor = (role) => {
    switch (role) {
      case "admin":
        return "bg-purple-100 dark:bg-purple-900/40 text-purple-800 dark:text-purple-300";
      case "user":
        return "bg-blue-100 dark:bg-blue-900/40 text-blue-800 dark:text-blue-300";
      default:
        return "bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-100";
    }
  };

  const getStatusText = (user) => {
    if (user.isActive === false) return "inactive";
    if (!user.isVerified) return "unverified";
    return "active";
  };

  const handleDeleteUser = async (userId, username) => {
    if (window.confirm(`Are you sure you want to delete user "${username}"? This action cannot be undone.`)) {
      const { skipped } = await withInFlightGuard(`admin-delete-user:${userId}`, async () => {
        try {
          await adminService.deleteUser(userId);
          fetchUsers();
        } catch (error) {
          console.error('Error deleting user:', error);
        }
      });
      if (skipped) return;
    }
  };

  const handleDeleteAllCustomers = async () => {
    if (window.confirm('Are you sure you want to delete ALL customers? This action cannot be undone and will only delete users with role "user".')) {
      const { skipped } = await withInFlightGuard('admin-delete-all-customers', async () => {
        try {
          await adminService.deleteAllCustomers();
          fetchUsers();
        } catch (error) {
          console.error('Error deleting customers:', error);
        }
      });
      if (skipped) return;
    }
  };

  const filteredUsers = users.filter(
    (user) =>
      user.username?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.email?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (loading) {
    return (
      <div className="space-y-6 p-6 max-w-7xl mx-auto">
        <div className="flex items-center justify-center h-64">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6 p-6 max-w-7xl mx-auto">
      {/* User Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Total Users */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md border border-sem-border-default dark:border-sem-border-default-dark p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Total Users</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                {userStats.total}
              </p>
            </div>
            <UserPlus className="h-8 w-8 text-blue-600" />
          </div>
        </div>

        {/* Active Users */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md border border-sem-border-default dark:border-sem-border-default-dark p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Active Users</p>
              <p className="text-2xl font-bold text-green-600 dark:text-green-400">
                {userStats.active}
              </p>
            </div>
            <div className="h-8 w-8 bg-green-100 dark:bg-green-900/40 rounded-full flex items-center justify-center">
              <div className="h-3 w-3 bg-green-600 rounded-full"></div>
            </div>
          </div>
        </div>

        {/* Administrators */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md border border-sem-border-default dark:border-sem-border-default-dark p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                Administrators
              </p>
              <p className="text-2xl font-bold text-purple-600 dark:text-purple-400">
                {userStats.admins}
              </p>
            </div>
            <div className="h-8 w-8 bg-purple-100 dark:bg-purple-900/40 rounded-full flex items-center justify-center">
              <div className="h-3 w-3 bg-purple-600 rounded-full"></div>
            </div>
          </div>
        </div>

        {/* Total Revenue */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md border border-sem-border-default dark:border-sem-border-default-dark p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Total Revenue</p>
              <p className="text-2xl font-bold text-blue-600 dark:text-blue-400">
                ${userStats.totalSpent.toLocaleString()}
              </p>
            </div>
            <div className="h-8 w-8 bg-blue-100 dark:bg-blue-900/40 rounded-full flex items-center justify-center">
              <div className="h-3 w-3 bg-blue-600 rounded-full"></div>
            </div>
          </div>
        </div>
      </div>

      {/* Users Table */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md border border-sem-border-default dark:border-sem-border-default-dark">
        {/* Header */}
        <div className={`p-6 ${adminCardHeader}`}>
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <h2 className="text-xl font-bold text-gray-900 dark:text-gray-100">
              All Users ({filteredUsers.length})
            </h2>
            <div className="flex gap-2 w-full sm:w-auto">
              <div className="relative flex-1 sm:flex-none">
                <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400 dark:text-gray-500" />
                <input
                  type="text"
                  placeholder="Search users..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className={`pl-10 w-full sm:w-64 ${adminInput}`}
                />
              </div>
              <button className="flex items-center bg-primary-600 hover:bg-primary-700 text-white px-4 py-2 rounded-md">
                <UserPlus className="h-4 w-4 mr-2" />
                Add User
              </button>
              <button 
                onClick={handleDeleteAllCustomers}
                className="flex items-center bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-md"
              >
                Delete All Customers
              </button>
            </div>
          </div>
        </div>

        {/* Table Content */}
        <div className="p-6">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className={`border-b ${adminCardHeader}`}>
                  <th className={`text-left py-3 px-2 ${adminTableHeader}`}>User</th>
                  <th className={`text-left py-3 px-2 ${adminTableHeader}`}>Role</th>
                  <th className={`text-left py-3 px-2 ${adminTableHeader}`}>Status</th>
                  <th className={`text-left py-3 px-2 ${adminTableHeader}`}>Join Date</th>
                  <th className={`text-left py-3 px-2 ${adminTableHeader}`}>Last Login</th>
                  <th className={`text-left py-3 px-2 ${adminTableHeader}`}>Orders</th>
                  <th className={`text-left py-3 px-2 ${adminTableHeader}`}>Total Spent</th>
                  <th className={`text-left py-3 px-2 ${adminTableHeader}`}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredUsers.map((user) => (
                  <tr key={user._id || user.id} className={adminTableRow}>
                    <td className="py-4 px-2">
                      <div className="flex items-center space-x-3">
                        <div className="w-8 h-8 bg-blue-100 dark:bg-blue-900/40 rounded-full flex items-center justify-center">
                          <span className="text-sm font-medium text-blue-600 dark:text-blue-300">
                            {user.username?.charAt(0).toUpperCase()}
                          </span>
                        </div>
                        <div>
                          <p className="font-medium text-gray-900 dark:text-gray-100">{user.username}</p>
                          <p className="text-sm text-gray-600 dark:text-gray-400 flex items-center">
                            <Mail className="h-3 w-3 mr-1" />
                            {user.email}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="py-4 px-2">
                      <span
                        className={`px-2 py-1 rounded-full text-xs ${getRoleColor(user.role)}`}
                      >
                        {user.role.charAt(0).toUpperCase() + user.role.slice(1)}
                      </span>
                    </td>
                    <td className="py-4 px-2">
                      <span
                        className={`px-2 py-1 rounded-full text-xs ${getStatusColor(getStatusText(user))}`}
                      >
                        {getStatusText(user).charAt(0).toUpperCase() +
                          getStatusText(user).slice(1)}
                      </span>
                    </td>
                    <td className="py-4 px-2 text-sm text-gray-900 dark:text-gray-100">
                      <div className="flex items-center">
                        <Calendar className="h-3 w-3 mr-1 text-gray-400 dark:text-gray-500" />
                        {user.joinDate ? new Date(user.joinDate).toLocaleDateString() : 'N/A'}
                      </div>
                    </td>
                    <td className="py-4 px-2 text-sm text-gray-900 dark:text-gray-100">
                      {user.lastLogin ? new Date(user.lastLogin).toLocaleDateString() : 'N/A'}
                    </td>
                    <td className="py-4 px-2 text-center text-gray-900 dark:text-gray-100">
                      {user.totalOrders || 0}
                    </td>
                    <td className="py-4 px-2 font-medium text-gray-900 dark:text-gray-100">
                      ${user.totalSpent || 0}
                    </td>
                    <td className="py-4 px-2">
                      <div className="flex space-x-1">
                        <button className="px-3 py-1 border border-gray-300 dark:border-gray-600 rounded-md hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300">
                          Edit
                        </button>
                        {user.role !== "admin" && (
                          <>
                            <button className="px-3 py-1 border border-gray-300 dark:border-gray-600 rounded-md hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300">
                              {getStatusText(user) === "active" ? "Suspend" : "Activate"}
                            </button>
                            <button 
                              onClick={() => handleDeleteUser(user._id, user.username)}
                              className="px-3 py-1 border border-red-300 dark:border-red-700 text-red-600 dark:text-red-400 rounded-md hover:bg-red-50 dark:hover:bg-red-900/30"
                            >
                              Delete
                            </button>
                          </>
                        )}
                      </div>
                    </td>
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
