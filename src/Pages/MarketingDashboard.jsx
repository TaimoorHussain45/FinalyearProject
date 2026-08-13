import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { marketingService } from '../services/apiService'; // Import marketingService
import { 
  FaChartLine, 
  FaBullhorn, 
  FaGift, 
  FaUsers, 
  FaEye, 
  FaMousePointer, 
  FaDollarSign,
  FaCalendarAlt,
  FaFilter,
  FaPlus,
  FaEdit,
  FaTrash,
  FaPlay,
  FaPause,
  FaStop,
  FaChartBar,
  FaStar,
  FaShoppingCart,
  FaHeart,
  FaSearch,
  FaTrophy,
  FaCoins,
  FaUserFriends,
  FaArrowDown,
  FaPercent,
  FaClock,
  FaCheckCircle,
  FaExclamationTriangle,
  FaInfoCircle
} from 'react-icons/fa';

const MarketingDashboard = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('overview');
  const [campaigns, setCampaigns] = useState([]);
  const [campaignStats, setCampaignStats] = useState({});
  const [loyaltyStats, setLoyaltyStats] = useState({});
  const [shoppingStats, setShoppingStats] = useState({});
  const [loading, setLoading] = useState(true);
  const [selectedCampaign, setSelectedCampaign] = useState(null);
  const [showCampaignModal, setShowCampaignModal] = useState(false);
  const [showCampaignDetails, setShowCampaignDetails] = useState(false);

  useEffect(() => {
    // Check authentication
    const token = localStorage.getItem('token');
    const userRole = localStorage.getItem('userRole');
    
    if (!token || userRole !== 'admin') {
      console.log('Not authenticated or not admin, redirecting to login');
      navigate('/SignIn');
      return;
    }
    
    fetchDashboardData();
  }, [navigate]);

  useEffect(() => {
    if (activeTab === 'campaigns') {
      fetchCampaigns();
    }
  }, [activeTab]);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      const [campaignStatsRes, loyaltyStatsRes, shoppingStatsRes] = await Promise.all([
        marketingService.getCampaignStats(), // Use marketingService
        marketingService.getLoyaltyStats(), // Use marketingService
        marketingService.getShoppingExperienceStats() // Use marketingService
      ]);

      setCampaignStats(campaignStatsRes.stats || {});
      setLoyaltyStats(loyaltyStatsRes.stats || {});
      setShoppingStats(shoppingStatsRes.stats || {});
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
      // If it's an authentication error, redirect to login
      if (error.response?.status === 401) {
        console.log('Authentication error, redirecting to login');
        navigate('/SignIn');
      }
    } finally {
      setLoading(false);
    }
  };

  const fetchCampaigns = async () => {
    try {
      const response = await marketingService.getAllCampaigns(); // Use marketingService
      setCampaigns(response.campaigns || []);
    } catch (error) {
      console.error('Error fetching campaigns:', error);
      // If it's an authentication error, redirect to login
      if (error.response?.status === 401) {
        console.log('Authentication error, redirecting to login');
        navigate('/SignIn');
      }
    }
  };

  const handleCreateCampaign = () => {
    setShowCampaignModal(true);
  };

  const handleCampaignAction = async (campaignId, action) => {
    try {
      switch (action) {
        case 'activate':
          await marketingService.activateCampaign(campaignId, { approvedBy: 'current-user-id' }); // Use marketingService
          break;
        case 'execute':
          await marketingService.executeCampaign(campaignId); // Use marketingService
          break;
        case 'delete':
          if (window.confirm('Are you sure you want to delete this campaign?')) {
            await marketingService.deleteCampaign(campaignId); // Use marketingService
          }
          break;
      }
      fetchCampaigns();
    } catch (error) {
      console.error('Error performing campaign action:', error);
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'active': return 'text-green-600 bg-green-100';
      case 'draft': return 'text-gray-600 dark:text-gray-400 dark:text-gray-500 bg-gray-100 dark:bg-gray-700';
      case 'scheduled': return 'text-blue-600 bg-blue-100';
      case 'paused': return 'text-yellow-600 bg-yellow-100';
      case 'completed': return 'text-purple-600 bg-purple-100';
      case 'cancelled': return 'text-red-600 bg-red-100';
      default: return 'text-gray-600 dark:text-gray-400 dark:text-gray-500 bg-gray-100 dark:bg-gray-700';
    }
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'urgent': return 'text-red-600 bg-red-100';
      case 'high': return 'text-orange-600 bg-orange-100';
      case 'medium': return 'text-blue-600 bg-blue-100';
      case 'low': return 'text-gray-600 dark:text-gray-400 dark:text-gray-500 bg-gray-100 dark:bg-gray-700';
      default: return 'text-gray-600 dark:text-gray-400 dark:text-gray-500 bg-gray-100 dark:bg-gray-700';
    }
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(amount || 0);
  };

  const formatNumber = (number) => {
    return new Intl.NumberFormat('en-US').format(number || 0);
  };

  const formatPercentage = (value) => {
    return `${(value || 0).toFixed(1)}%`;
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-800 flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-800 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100">Marketing Dashboard</h1>
          <p className="text-gray-600 dark:text-gray-400 dark:text-gray-500 mt-2">Manage campaigns, loyalty programs, and track shopping experience</p>
        </div>

        {/* Tab Navigation */}
        <div className="mb-6">
          <nav className="flex space-x-8">
            {[
              { id: 'overview', name: 'Overview', icon: FaChartLine },
              { id: 'campaigns', name: 'Campaigns', icon: FaBullhorn },
              { id: 'loyalty', name: 'Loyalty Program', icon: FaGift },
              { id: 'experience', name: 'Shopping Experience', icon: FaUsers }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center space-x-2 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                  activeTab === tab.id
                    ? 'bg-blue-100 text-blue-700'
                    : 'text-gray-500 dark:text-gray-400 dark:text-gray-500 hover:text-gray-700 dark:hover:text-gray-300 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 dark:bg-gray-700'
                }`}
              >
                <tab.icon className="h-4 w-4" />
                <span>{tab.name}</span>
              </button>
            ))}
          </nav>
        </div>

        {/* Overview Tab */}
        {activeTab === 'overview' && (
          <div className="space-y-6">
            {/* Key Metrics */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
                <div className="flex items-center">
                  <div className="p-2 bg-blue-100 rounded-lg">
                    <FaBullhorn className="h-6 w-6 text-blue-600" />
                  </div>
                  <div className="ml-4">
                    <p className="text-sm font-medium text-gray-600 dark:text-gray-400 dark:text-gray-500">Active Campaigns</p>
                    <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">{campaignStats.activeCampaigns || 0}</p>
                  </div>
                </div>
              </div>

              <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
                <div className="flex items-center">
                  <div className="p-2 bg-green-100 rounded-lg">
                    <FaGift className="h-6 w-6 text-green-600" />
                  </div>
                  <div className="ml-4">
                    <p className="text-sm font-medium text-gray-600 dark:text-gray-400 dark:text-gray-500">Loyalty Members</p>
                    <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">{formatNumber(loyaltyStats.activeMembers || 0)}</p>
                  </div>
                </div>
              </div>

              <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
                <div className="flex items-center">
                  <div className="p-2 bg-purple-100 rounded-lg">
                    <FaUsers className="h-6 w-6 text-purple-600" />
                  </div>
                  <div className="ml-4">
                    <p className="text-sm font-medium text-gray-600 dark:text-gray-400 dark:text-gray-500">Active Users</p>
                    <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">{formatNumber(shoppingStats.activeUsers || 0)}</p>
                  </div>
                </div>
              </div>

              <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
                <div className="flex items-center">
                  <div className="p-2 bg-orange-100 rounded-lg">
                    <FaDollarSign className="h-6 w-6 text-orange-600" />
                  </div>
                  <div className="ml-4">
                    <p className="text-sm font-medium text-gray-600 dark:text-gray-400 dark:text-gray-500">Total Revenue</p>
                    <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">{formatCurrency(campaignStats.totalRevenue || 0)}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Campaign Performance */}
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow">
              <div className="px-6 py-4 border-b border-gray-200 dark:border-gray-700">
                <h3 className="text-lg font-medium text-gray-900 dark:text-gray-100">Campaign Performance</h3>
              </div>
              <div className="p-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="text-center">
                    <p className="text-2xl font-bold text-blue-600">{formatNumber(campaignStats.totalSent || 0)}</p>
                    <p className="text-sm text-gray-600 dark:text-gray-400 dark:text-gray-500">Total Sent</p>
                  </div>
                  <div className="text-center">
                    <p className="text-2xl font-bold text-green-600">{formatPercentage(campaignStats.openRate || 0)}</p>
                    <p className="text-sm text-gray-600 dark:text-gray-400 dark:text-gray-500">Open Rate</p>
                  </div>
                  <div className="text-center">
                    <p className="text-2xl font-bold text-purple-600">{formatPercentage(campaignStats.clickRate || 0)}</p>
                    <p className="text-sm text-gray-600 dark:text-gray-400 dark:text-gray-500">Click Rate</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Loyalty Program Stats */}
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow">
              <div className="px-6 py-4 border-b border-gray-200 dark:border-gray-700">
                <h3 className="text-lg font-medium text-gray-900 dark:text-gray-100">Loyalty Program</h3>
              </div>
              <div className="p-6">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                  <div className="text-center">
                    <p className="text-2xl font-bold text-green-600">{formatNumber(loyaltyStats.totalPoints || 0)}</p>
                    <p className="text-sm text-gray-600 dark:text-gray-400 dark:text-gray-500">Total Points</p>
                  </div>
                  <div className="text-center">
                    <p className="text-2xl font-bold text-blue-600">{formatCurrency(loyaltyStats.totalRevenue || 0)}</p>
                    <p className="text-sm text-gray-600 dark:text-gray-400 dark:text-gray-500">Revenue</p>
                  </div>
                  <div className="text-center">
                    <p className="text-2xl font-bold text-purple-600">{formatNumber(loyaltyStats.averagePointsPerMember || 0)}</p>
                    <p className="text-sm text-gray-600 dark:text-gray-400 dark:text-gray-500">Avg Points/Member</p>
                  </div>
                  <div className="text-center">
                    <p className="text-2xl font-bold text-orange-600">{formatNumber(loyaltyStats.totalConverted || 0)}</p>
                    <p className="text-sm text-gray-600 dark:text-gray-400 dark:text-gray-500">Conversions</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Campaigns Tab */}
        {activeTab === 'campaigns' && (
          <div className="space-y-6">
            {/* Campaign Actions */}
            <div className="flex justify-between items-center">
              <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100">Marketing Campaigns</h2>
              <button
                onClick={handleCreateCampaign}
                className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
              >
                <FaPlus className="h-4 w-4 mr-2" />
                Create Campaign
              </button>
            </div>

            {/* Campaigns List */}
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow overflow-hidden">
              <div className="px-6 py-4 border-b border-gray-200 dark:border-gray-700">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-medium text-gray-900 dark:text-gray-100">All Campaigns</h3>
                  <div className="flex items-center space-x-4">
                    <div className="flex items-center space-x-2">
                      <FaFilter className="h-4 w-4 text-gray-400 dark:text-gray-500" />
                      <select className="border border-gray-300 dark:border-gray-600 rounded-md px-3 py-1 text-sm">
                        <option>All Status</option>
                        <option>Active</option>
                        <option>Draft</option>
                        <option>Scheduled</option>
                      </select>
                    </div>
                  </div>
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
                  <thead className="bg-gray-50 dark:bg-gray-800">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 dark:text-gray-500 uppercase tracking-wider">
                        Campaign
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 dark:text-gray-500 uppercase tracking-wider">
                        Type
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 dark:text-gray-500 uppercase tracking-wider">
                        Status
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 dark:text-gray-500 uppercase tracking-wider">
                        Priority
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 dark:text-gray-500 uppercase tracking-wider">
                        Performance
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 dark:text-gray-500 uppercase tracking-wider">
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
                    {campaigns.map((campaign) => (
                      <tr key={campaign._id} className="hover:bg-gray-50 dark:hover:bg-gray-700 dark:bg-gray-800">
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div>
                            <div className="text-sm font-medium text-gray-900 dark:text-gray-100">{campaign.name}</div>
                            <div className="text-sm text-gray-500 dark:text-gray-400 dark:text-gray-500">{campaign.content?.title}</div>
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 dark:bg-blue-900/40 text-blue-800 dark:text-blue-300">
                            {campaign.type.replace('_', ' ')}
                          </span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(campaign.status)}`}>
                            {campaign.status}
                          </span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getPriorityColor(campaign.priority)}`}>
                            {campaign.priority}
                          </span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm text-gray-900 dark:text-gray-100">
                            <div className="flex items-center space-x-2">
                              <FaEye className="h-3 w-3 text-gray-400 dark:text-gray-500" />
                              <span>{formatNumber(campaign.metrics?.sent || 0)}</span>
                            </div>
                            <div className="flex items-center space-x-2">
                              <FaMousePointer className="h-3 w-3 text-gray-400 dark:text-gray-500" />
                              <span>{formatNumber(campaign.metrics?.clicked || 0)}</span>
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                          <div className="flex items-center space-x-2">
                            <button
                              onClick={() => setSelectedCampaign(campaign)}
                              className="text-blue-600 hover:text-blue-900"
                            >
                              <FaEye className="h-4 w-4" />
                            </button>
                            <button
                              onClick={() => handleCampaignAction(campaign._id, 'activate')}
                              className="text-green-600 hover:text-green-900"
                            >
                              <FaPlay className="h-4 w-4" />
                            </button>
                            <button
                              onClick={() => handleCampaignAction(campaign._id, 'execute')}
                              className="text-purple-600 hover:text-purple-900"
                            >
                              <FaBullhorn className="h-4 w-4" />
                            </button>
                            <button
                              onClick={() => handleCampaignAction(campaign._id, 'delete')}
                              className="text-red-600 hover:text-red-900"
                            >
                              <FaTrash className="h-4 w-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* Loyalty Program Tab */}
        {activeTab === 'loyalty' && (
          <div className="space-y-6">
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow">
              <div className="px-6 py-4 border-b border-gray-200 dark:border-gray-700">
                <h3 className="text-lg font-medium text-gray-900 dark:text-gray-100">Loyalty Program Overview</h3>
              </div>
              <div className="p-6">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                  <div className="text-center p-4 bg-blue-50 rounded-lg">
                    <FaUsers className="h-8 w-8 text-blue-600 mx-auto mb-2" />
                    <p className="text-2xl font-bold text-blue-600">{formatNumber(loyaltyStats.totalMembers || 0)}</p>
                    <p className="text-sm text-gray-600 dark:text-gray-400 dark:text-gray-500">Total Members</p>
                  </div>
                  <div className="text-center p-4 bg-green-50 rounded-lg">
                    <FaCoins className="h-8 w-8 text-green-600 mx-auto mb-2" />
                    <p className="text-2xl font-bold text-green-600">{formatNumber(loyaltyStats.totalPoints || 0)}</p>
                    <p className="text-sm text-gray-600 dark:text-gray-400 dark:text-gray-500">Total Points</p>
                  </div>
                  <div className="text-center p-4 bg-purple-50 rounded-lg">
                    <FaDollarSign className="h-8 w-8 text-purple-600 mx-auto mb-2" />
                    <p className="text-2xl font-bold text-purple-600">{formatCurrency(loyaltyStats.totalRevenue || 0)}</p>
                    <p className="text-sm text-gray-600 dark:text-gray-400 dark:text-gray-500">Total Revenue</p>
                  </div>
                  <div className="text-center p-4 bg-orange-50 rounded-lg">
                    <FaTrophy className="h-8 w-8 text-orange-600 mx-auto mb-2" />
                    <p className="text-2xl font-bold text-orange-600">{formatNumber(loyaltyStats.averagePointsPerMember || 0)}</p>
                    <p className="text-sm text-gray-600 dark:text-gray-400 dark:text-gray-500">Avg Points/Member</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Shopping Experience Tab */}
        {activeTab === 'experience' && (
          <div className="space-y-6">
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow">
              <div className="px-6 py-4 border-b border-gray-200 dark:border-gray-700">
                <h3 className="text-lg font-medium text-gray-900 dark:text-gray-100">Shopping Experience Analytics</h3>
              </div>
              <div className="p-6">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                  <div className="text-center p-4 bg-blue-50 rounded-lg">
                    <FaUsers className="h-8 w-8 text-blue-600 mx-auto mb-2" />
                    <p className="text-2xl font-bold text-blue-600">{formatNumber(shoppingStats.totalUsers || 0)}</p>
                    <p className="text-sm text-gray-600 dark:text-gray-400 dark:text-gray-500">Total Users</p>
                  </div>
                  <div className="text-center p-4 bg-green-50 rounded-lg">
                    <FaShoppingCart className="h-8 w-8 text-green-600 mx-auto mb-2" />
                    <p className="text-2xl font-bold text-green-600">{formatNumber(shoppingStats.totalSessions || 0)}</p>
                    <p className="text-sm text-gray-600 dark:text-gray-400 dark:text-gray-500">Total Sessions</p>
                  </div>
                  <div className="text-center p-4 bg-purple-50 rounded-lg">
                    <FaChartLine className="h-8 w-8 text-purple-600 mx-auto mb-2" />
                    <p className="text-2xl font-bold text-purple-600">{formatPercentage(shoppingStats.averageConversionRate || 0)}</p>
                    <p className="text-sm text-gray-600 dark:text-gray-400 dark:text-gray-500">Conversion Rate</p>
                  </div>
                  <div className="text-center p-4 bg-orange-50 rounded-lg">
                    <FaClock className="h-8 w-8 text-orange-600 mx-auto mb-2" />
                    <p className="text-2xl font-bold text-orange-600">{formatNumber(shoppingStats.averageSessionDuration || 0)}s</p>
                    <p className="text-sm text-gray-600 dark:text-gray-400 dark:text-gray-500">Avg Session Duration</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default MarketingDashboard; 