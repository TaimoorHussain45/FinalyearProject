import React, { useEffect, useState } from "react";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { reviewService } from "../../services/apiService";

const Reviews = () => {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchReviews = async () => {
    setLoading(true);
    try {
      const res = await reviewService.getMyReviews();
      setReviews(res.reviews || []);
    } catch (err) {
      // Error is already handled by the service
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchReviews();
  }, []);

  return (
    <div className="p-4">
      <ToastContainer />
      <h2 className="text-2xl font-bold mb-4">Your Reviews</h2>
      {loading ? (
        <div>Loading...</div>
      ) : reviews.length === 0 ? (
        <div>No reviews found.</div>
      ) : (
        <ul className="space-y-4">
          {reviews.map((review) => (
            <li key={review._id} className="border p-2 rounded">
              <div className="font-semibold">Product: {review.product}</div>
              <div>Rating: {review.rating} / 5</div>
              <div>Comment: {review.comment || "-"}</div>
              <div className="text-xs text-gray-500">{new Date(review.createdAt).toLocaleString()}</div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default Reviews;
