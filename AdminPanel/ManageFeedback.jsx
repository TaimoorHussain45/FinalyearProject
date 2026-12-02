import React, { useState, useEffect } from "react";
import { Search, Star, Trash2 } from "lucide-react";
import axios from "axios";
import { BASE_URL, Routes } from "../src/constant/api";
import { adminInput, adminCardHeader } from "./adminStyles";

const ManageFeedback = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [feedbacks, setFeedbacks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchFeedback = async () => {
      setLoading(true);
      setError(null);
      try {
        const token = localStorage.getItem("token");
        const res = await axios.get(`${BASE_URL}${Routes.ADMINFEEDBACK}`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        setFeedbacks(res.data.feedback || []);
      } catch (err) {
        setError("Failed to fetch feedback");
      } finally {
        setLoading(false);
      }
    };
    fetchFeedback();
  }, []);

  const handleStatusUpdate = async (id, newStatus) => {
    try {
      const token = localStorage.getItem("token");
      await axios.put(`${BASE_URL}${Routes.ADMINFEEDBACK}/${id}`, { status: newStatus }, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setFeedbacks((prev) =>
        prev.map((f) => (f._id === id ? { ...f, status: newStatus } : f))
      );
    } catch (err) {
      setError("Failed to update feedback status");
    }
  };

  const handleDelete = async (id) => {
    try {
      const token = localStorage.getItem("token");
      await axios.delete(`${BASE_URL}${Routes.ADMINFEEDBACK}/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setFeedbacks((prev) => prev.filter((f) => f._id !== id));
    } catch (err) {
      setError("Failed to delete feedback");
    }
  };

  const renderStars = (rating) => {
    return [...Array(5)].map((_, i) => (
      <Star
        key={i}
        className={`h-4 w-4 ${i < rating ? "text-yellow-400 fill-current" : "text-gray-300 dark:text-gray-600"}`}
      />
    ));
  };

  const filteredFeedbacks = feedbacks.filter(
    (feedback) =>
      feedback.user?.username?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      feedback.message?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (loading) {
    return <div className="p-8 text-center text-gray-600 dark:text-gray-400">Loading feedback...</div>;
  }
  if (error) {
    return <div className="p-8 text-center text-red-500">{error}</div>;
  }

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow border border-sem-border-default dark:border-sem-border-default-dark">
      <div className={`p-5 ${adminCardHeader}`}>
        <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">Feedback Management</h3>
      </div>
      <div className="p-5">
        {/* Search */}
        <div className="flex items-center space-x-2 mb-6">
          <Search className="h-4 w-4 text-gray-400 dark:text-gray-500" />
          <input
            type="text"
            placeholder="Search feedback..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className={`max-w-sm ${adminInput}`}
          />
        </div>

        {/* Feedback List */}
        <div className="space-y-4">
          {filteredFeedbacks.map((feedback) => (
            <div key={feedback._id} className="border border-sem-border-default dark:border-sem-border-default-dark rounded-lg p-4 bg-white dark:bg-gray-800/50">
              <div className="flex justify-between items-start mb-3">
                <div>
                  <div className="flex items-center space-x-2 mb-1">
                    <span className="font-medium text-gray-900 dark:text-gray-100">{feedback.user?.username || "-"}</span>
                    <span className="text-sm text-gray-600 dark:text-gray-400">
                      ({feedback.user?.email || "-"})
                    </span>
                  </div>
                  <div className="flex items-center space-x-2 mb-2">
                    <div className="flex">{renderStars(feedback.rating)}</div>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <span
                    className={`text-xs px-2 py-1 rounded-full ${
                      feedback.status === "resolved"
                        ? "bg-green-100 dark:bg-green-900/40 text-green-800 dark:text-green-300"
                        : "bg-yellow-100 dark:bg-yellow-900/40 text-yellow-800 dark:text-yellow-300"
                    }`}
                  >
                    {feedback.status.charAt(0).toUpperCase() + feedback.status.slice(1)}
                  </span>
                  <span className="text-sm text-gray-500 dark:text-gray-400">{new Date(feedback.createdAt).toLocaleDateString()}</span>
                </div>
              </div>

              <p className="text-gray-700 dark:text-gray-300 mb-4">{feedback.message}</p>

              <div className="flex space-x-2">
                <select
                  value={feedback.status}
                  onChange={(e) => handleStatusUpdate(feedback._id, e.target.value)}
                  className={adminInput}
                >
                  <option value="pending">Pending</option>
                  <option value="resolved">Resolved</option>
                </select>
                <button
                  onClick={() => handleDelete(feedback._id)}
                  className="inline-flex items-center justify-center rounded-md border border-gray-300 dark:border-gray-600 px-2 py-1 text-sm font-medium hover:bg-gray-50 dark:hover:bg-gray-700 focus:outline-none focus:ring-1 focus:ring-blue-500"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
export default ManageFeedback;
