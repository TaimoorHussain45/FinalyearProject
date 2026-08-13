import React, { useState, useEffect } from 'react';
import { authService } from '../services/apiService';
import { withInFlightGuard } from '../utils/inFlightGuard';
import { toast, ToastContainer } from 'react-toastify'; // Import toast and ToastContainer
import 'react-toastify/dist/ReactToastify.css';
import { IMAGE_BASE_URL } from "../constant/api"; // Import IMAGE_BASE_URL

const Account = () => {
  const [userProfile, setUserProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    phone: '',
    address: {
      street: '',
      city: '',
      state: '',
      postalCode: '',
      country: '',
    },
  });
  const [profileImageFile, setProfileImageFile] = useState(null);

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      setLoading(true);
      const response = await authService.getProfile();
      setUserProfile(response.user);
      setFormData({
        username: response.user.username || '',
        email: response.user.email || '',
        phone: response.user.phone || '',
        address: {
          street: response.user.address?.street || '',
          city: response.user.address?.city || '',
          state: response.user.address?.state || '',
          postalCode: response.user.address?.postalCode || '',
          country: response.user.address?.country || '',
        },
      });
    } catch (error) {
      console.error('Error fetching profile:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    if (name.startsWith('address.')) {
      setFormData((prev) => ({
        ...prev,
        address: {
          ...prev.address,
          [name.split('.')[1]]: value,
        },
      }));
    } else {
      setFormData((prev) => ({
        ...prev,
        [name]: value,
      }));
    }
  };

  const handleImageChange = (e) => {
    setProfileImageFile(e.target.files[0]);
  };

  const handleUpdateProfile = async (e) => {
    e.preventDefault();
    const { skipped } = await withInFlightGuard('account-profile-update', async () => {
      try {
        const updateData = { ...formData };
        if (profileImageFile) {
          await authService.uploadProfileImage(profileImageFile);
          toast.success('Profile image updated!');
        }
        const response = await authService.updateProfile(updateData);
        setUserProfile(response.user);
        setIsEditing(false);
        toast.success('Profile updated successfully!');
      } catch (error) {
        console.error('Error updating profile:', error);
        toast.error(error.response?.data?.message || 'Failed to update profile');
      }
    });
    if (skipped) return;
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (!userProfile) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
        <p className="text-lg text-gray-600 dark:text-gray-400">Profile not found or not logged in.</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white dark:bg-gray-900 py-20">
      <ToastContainer />
      <div className="max-w-2xl mx-auto px-6">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-gray-100 mb-6">Account</h1>
          <p className="text-xl text-gray-600 dark:text-gray-400">Manage your profile, view your order history, and update your preferences.</p>
        </div>
        
        <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-6 mb-8 shadow-md dark:shadow-gray-950/40">
          <div className="flex items-center space-x-6 mb-6">
            <img
              src={userProfile.profileImage ? `${IMAGE_BASE_URL}${userProfile.profileImage}` : '/placeholder-profile.png'}
              alt="Profile"
              className="w-24 h-24 rounded-full object-cover border-4 border-white dark:border-gray-700 shadow-lg"
              onError={(e) => { e.target.src = '/placeholder-profile.png'; }}
            />
            <div>
              <h2 className="text-2xl font-semibold text-gray-900 dark:text-gray-100">{userProfile.username}</h2>
              <p className="text-gray-700 dark:text-gray-300">{userProfile.email}</p>
              <p className="text-sm text-gray-500 dark:text-gray-400 capitalize">Role: {userProfile.role}</p>
            </div>
          </div>

          {!isEditing ? (
            <div>
              <h3 className="text-xl font-semibold mb-4 text-gray-800 dark:text-gray-100">Personal Information</h3>
              <p className="text-gray-700 dark:text-gray-300 mb-2"><strong>Username:</strong> {userProfile.username}</p>
              <p className="text-gray-700 dark:text-gray-300 mb-2"><strong>Email:</strong> {userProfile.email}</p>
              <p className="text-gray-700 dark:text-gray-300 mb-2"><strong>Phone:</strong> {userProfile.phone || 'N/A'}</p>
              
              <h3 className="text-xl font-semibold mt-6 mb-4 text-gray-800 dark:text-gray-100">Address</h3>
              {userProfile.address ? (
                <div className="bg-white dark:bg-gray-900 p-4 rounded-md shadow-sm">
                  <p className="text-gray-700 dark:text-gray-300">{userProfile.address.street}</p>
                  <p className="text-gray-700 dark:text-gray-300">{userProfile.address.city}, {userProfile.address.state} {userProfile.address.postalCode}</p>
                  <p className="text-gray-700 dark:text-gray-300">{userProfile.address.country}</p>
                </div>
              ) : (
                <p className="text-gray-600 dark:text-gray-400">No address set.</p>
              )}

              <button
                onClick={() => setIsEditing(true)}
                className="mt-8 bg-primary-600 text-white px-6 py-2 rounded-lg hover:bg-primary-700 transition-colors shadow"
              >
                Edit Profile
              </button>
            </div>
          ) : (
            <form onSubmit={handleUpdateProfile} className="space-y-6">
              <h3 className="text-xl font-semibold mb-4 text-gray-800 dark:text-gray-100">Edit Profile</h3>
              
              <div>
                <label htmlFor="username" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Username</label>
                <input
                  type="text"
                  id="username"
                  name="username"
                  value={formData.username}
                  onChange={handleInputChange}
                  className="mt-1 block w-full border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 rounded-md shadow-sm p-2"
                />
              </div>
              
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Email</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  className="mt-1 block w-full border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 rounded-md shadow-sm p-2"
                />
              </div>

              <div>
                <label htmlFor="phone" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Phone (Optional)</label>
                <input
                  type="text"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  className="mt-1 block w-full border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 rounded-md shadow-sm p-2"
                  placeholder="e.g., +1234567890"
                />
              </div>
              
              <h3 className="text-xl font-semibold mt-6 mb-4 text-gray-800 dark:text-gray-100">Address Information</h3>

              <div>
                <label htmlFor="address.street" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Street Address</label>
                <input
                  type="text"
                  id="address.street"
                  name="address.street"
                  value={formData.address.street}
                  onChange={handleInputChange}
                  className="mt-1 block w-full border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 rounded-md shadow-sm p-2"
                />
              </div>
              <div>
                <label htmlFor="address.city" className="block text-sm font-medium text-gray-700 dark:text-gray-300">City</label>
                <input
                  type="text"
                  id="address.city"
                  name="address.city"
                  value={formData.address.city}
                  onChange={handleInputChange}
                  className="mt-1 block w-full border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 rounded-md shadow-sm p-2"
                />
              </div>
              <div>
                <label htmlFor="address.state" className="block text-sm font-medium text-gray-700 dark:text-gray-300">State/Province</label>
                <input
                  type="text"
                  id="address.state"
                  name="address.state"
                  value={formData.address.state}
                  onChange={handleInputChange}
                  className="mt-1 block w-full border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 rounded-md shadow-sm p-2"
                />
              </div>
              <div>
                <label htmlFor="address.postalCode" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Postal Code</label>
                <input
                  type="text"
                  id="address.postalCode"
                  name="address.postalCode"
                  value={formData.address.postalCode}
                  onChange={handleInputChange}
                  className="mt-1 block w-full border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 rounded-md shadow-sm p-2"
                />
              </div>
              <div>
                <label htmlFor="address.country" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Country</label>
                <input
                  type="text"
                  id="address.country"
                  name="address.country"
                  value={formData.address.country}
                  onChange={handleInputChange}
                  className="mt-1 block w-full border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 rounded-md shadow-sm p-2"
                />
              </div>

              <div>
                <label htmlFor="profileImage" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Profile Image (Optional)</label>
                <input
                  type="file"
                  id="profileImage"
                  name="profileImage"
                  accept="image/*"
                  onChange={handleImageChange}
                  className="mt-1 block w-full text-sm text-gray-900 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
                />
              </div>
              
              <div className="flex justify-end space-x-4">
                <button
                  type="button"
                  onClick={() => setIsEditing(false)}
                  className="px-6 py-2 border border-gray-300 dark:border-gray-600 rounded-lg text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors shadow"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors shadow"
                >
                  Save Changes
                </button>
              </div>
            </form>
          )}
        </div>

        {/* Other Account Features - static for now */}
        <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-md dark:shadow-gray-950/40">
          <h2 className="text-xl font-semibold mb-4 text-gray-800 dark:text-gray-100">Account Features</h2>
          <ul className="list-disc list-inside text-gray-700 dark:text-gray-300 space-y-2">
            <li>View and track orders</li>
            <li>Manage delivery addresses</li>
            <li>Update payment methods</li>
            <li>Access wishlist</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Account; 