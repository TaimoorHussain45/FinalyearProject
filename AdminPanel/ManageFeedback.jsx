import React, { useState } from "react";
import { Search, Star, Trash2 } from "lucide-react";

const ManageFeedback = () => {
  const [searchTerm, setSearchTerm] = useState("");

  const [feedbacks, setFeedbacks] = useState([
    {
      id: 1,
      customer: "John Doe",
      email: "john@example.com",
      product: "Premium Wireless Headphones",
      rating: 5,
      comment:
        "Excellent sound quality and comfortable to wear for long periods.",
      date: "2024-06-20",
      status: "Published",
    },
    {
      id: 2,
      customer: "Jane Smith",
      email: "jane@example.com",
      product: "Smart Fitness Watch",
      rating: 4,
      comment: "Great battery life, but the interface could be more intuitive.",
      date: "2024-06-18",
      status: "Pending",
    },
    {
      id: 3,
      customer: "Bob Johnson",
      email: "bob@example.com",
      product: "Gaming Keyboard",
      rating: 2,
      comment: "Keys feel cheap and the backlighting is inconsistent.",
      date: "2024-06-15",
      status: "Pending",
    },
  ]);

  const handleStatusUpdate = (id, newStatus) => {
    setFeedbacks(
      feedbacks.map((feedback) =>
        feedback.id === id ? { ...feedback, status: newStatus } : feedback
      )
    );
  };

  const handleDelete = (id) => {
    setFeedbacks(feedbacks.filter((f) => f.id !== id));
  };

  const renderStars = (rating) => {
    return [...Array(5)].map((_, i) => (
      <Star
        key={i}
        className={`h-4 w-4 ${
          i < rating ? "text-yellow-400 fill-current" : "text-gray-300"
        }`}
      />
    ));
  };

  const filteredFeedbacks = feedbacks.filter(
    (feedback) =>
      feedback.customer.toLowerCase().includes(searchTerm.toLowerCase()) ||
      feedback.product.toLowerCase().includes(searchTerm.toLowerCase()) ||
      feedback.comment.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="bg-white rounded-lg shadow">
      <div className="p-5 border-b">
        <h3 className="text-lg font-semibold">Feedback Management</h3>
      </div>
      <div className="p-5">
        {/* Search */}
        <div className="flex items-center space-x-2 mb-6">
          <Search className="h-4 w-4 text-gray-400" />
          <input
            type="text"
            placeholder="Search feedback..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="max-w-sm border rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* Feedback List */}
        <div className="space-y-4">
          {filteredFeedbacks.map((feedback) => (
            <div key={feedback.id} className="border rounded-lg p-4">
              <div className="flex justify-between items-start mb-3">
                <div>
                  <div className="flex items-center space-x-2 mb-1">
                    <span className="font-medium">{feedback.customer}</span>
                    <span className="text-sm text-gray-600">
                      ({feedback.email})
                    </span>
                  </div>
                  <div className="flex items-center space-x-2 mb-2">
                    <div className="flex">{renderStars(feedback.rating)}</div>
                    <span className="text-sm text-gray-600">
                      for {feedback.product}
                    </span>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <span
                    className={`text-xs px-2 py-1 rounded-full ${
                      feedback.status === "Published"
                        ? "bg-green-100 text-green-800"
                        : "bg-yellow-100 text-yellow-800"
                    }`}
                  >
                    {feedback.status}
                  </span>
                  <span className="text-sm text-gray-500">{feedback.date}</span>
                </div>
              </div>

              <p className="text-gray-700 mb-4">{feedback.comment}</p>

              <div className="flex space-x-2">
                <select
                  value={feedback.status}
                  onChange={(e) =>
                    handleStatusUpdate(feedback.id, e.target.value)
                  }
                  className="text-sm border rounded px-2 py-1 focus:outline-none focus:ring-1 focus:ring-blue-500"
                >
                  <option value="Pending">Pending</option>
                  <option value="Published">Published</option>
                  <option value="Hidden">Hidden</option>
                </select>
                <button
                  onClick={() => handleDelete(feedback.id)}
                  className="inline-flex items-center justify-center rounded-md border border-gray-300 px-2 py-1 text-sm font-medium hover:bg-gray-50 focus:outline-none focus:ring-1 focus:ring-blue-500"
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
