import React, { useState } from 'react';
import { toast } from 'react-toastify';
import { notificationService } from '../../services/apiService';
import { FaBell, FaPaperPlane, FaBullhorn } from 'react-icons/fa';

const NotificationManager = () => {
  const [notificationData, setNotificationData] = useState({
    userId: '',
    type: 'system_announcement',
    title: '',
    message: '',
    priority: 'medium'
  });
  const [loading, setLoading] = useState(false);

  const notificationTypes = [
    { value: 'order_status', label: 'Order Status' },
    { value: 'payment_status', label: 'Payment Status' },
    { value: 'delivery_update', label: 'Delivery Update' },
    { value: 'promo_code', label: 'Promo Code' },
    { value: 'system_announcement', label: 'System Announcement' },
    { value: 'security_alert', label: 'Security Alert' },
    { value: 'account_update', label: 'Account Update' }
  ];

  const priorities = [
    { value: 'low', label: 'Low' },
    { value: 'medium', label: 'Medium' },
    { value: 'high', label: 'High' },
    { value: 'urgent', label: 'Urgent' }
  ];

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setNotificationData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!notificationData.title || !notificationData.message) {
      toast.error('Title and message are required');
      return;
    }

    setLoading(true);
    try {
      await notificationService.createNotification(notificationData);
      toast.success('Notification sent successfully!');
      
      // Reset form
      setNotificationData({
        userId: '',
        type: 'system_announcement',
        title: '',
        message: '',
        priority: 'medium'
      });
    } catch (error) {
      console.error('Failed to send notification:', error);
      toast.error('Failed to send notification');
    } finally {
      setLoading(false);
    }
  };

  const sendTestNotification = async () => {
    const testNotification = {
      userId: '', // Will be sent to all users if empty
      type: 'system_announcement',
      title: 'Welcome to SHOP.CO!',
      message: 'Thank you for shopping with us. Check out our latest collections and exclusive offers!',
      priority: 'medium'
    };

    setLoading(true);
    try {
      await notificationService.createNotification(testNotification);
      toast.success('Test notification sent!');
    } catch (error) {
      console.error('Failed to send test notification:', error);
      toast.error('Failed to send test notification');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto p-6 bg-white rounded-lg shadow-lg">
      <div className="flex items-center mb-6">
        <FaBell className="text-blue-600 mr-3 text-2xl" />
        <h2 className="text-2xl font-bold text-gray-900">Notification Manager</h2>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* User ID */}
        <div>
          <label htmlFor="userId" className="block text-sm font-medium text-gray-700 mb-2">
            User ID (Optional - leave empty for system announcement)
          </label>
          <input
            type="text"
            id="userId"
            name="userId"
            value={notificationData.userId}
            onChange={handleInputChange}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Enter specific user ID or leave empty for all users"
          />
        </div>

        {/* Notification Type */}
        <div>
          <label htmlFor="type" className="block text-sm font-medium text-gray-700 mb-2">
            Notification Type
          </label>
          <select
            id="type"
            name="type"
            value={notificationData.type}
            onChange={handleInputChange}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            {notificationTypes.map(type => (
              <option key={type.value} value={type.value}>
                {type.label}
              </option>
            ))}
          </select>
        </div>

        {/* Title */}
        <div>
          <label htmlFor="title" className="block text-sm font-medium text-gray-700 mb-2">
            Title *
          </label>
          <input
            type="text"
            id="title"
            name="title"
            value={notificationData.title}
            onChange={handleInputChange}
            required
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Enter notification title"
          />
        </div>

        {/* Message */}
        <div>
          <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
            Message *
          </label>
          <textarea
            id="message"
            name="message"
            value={notificationData.message}
            onChange={handleInputChange}
            required
            rows={4}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Enter notification message"
          />
        </div>

        {/* Priority */}
        <div>
          <label htmlFor="priority" className="block text-sm font-medium text-gray-700 mb-2">
            Priority
          </label>
          <select
            id="priority"
            name="priority"
            value={notificationData.priority}
            onChange={handleInputChange}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            {priorities.map(priority => (
              <option key={priority.value} value={priority.value}>
                {priority.label}
              </option>
            ))}
          </select>
        </div>

        {/* Buttons */}
        <div className="flex space-x-4">
          <button
            type="submit"
            disabled={loading}
            className="flex-1 bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-50 flex items-center justify-center"
          >
            <FaPaperPlane className="mr-2" />
            {loading ? 'Sending...' : 'Send Notification'}
          </button>
          
          <button
            type="button"
            onClick={sendTestNotification}
            disabled={loading}
            className="bg-green-600 text-white py-2 px-4 rounded-md hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500 disabled:opacity-50 flex items-center"
          >
            <FaBullhorn className="mr-2" />
            Test
          </button>
        </div>
      </form>

      <div className="mt-6 p-4 bg-gray-50 rounded-md">
        <h3 className="font-medium text-gray-900 mb-2">How it works:</h3>
        <ul className="text-sm text-gray-600 space-y-1">
          <li>• Leave User ID empty to send system-wide announcements</li>
          <li>• Specific User ID will send notification to that user only</li>
          <li>• Notifications appear in the bell icon in the navigation bar</li>
          <li>• Users can mark notifications as read or delete them</li>
        </ul>
      </div>
    </div>
  );
};

export default NotificationManager;
