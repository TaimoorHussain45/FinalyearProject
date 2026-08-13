import React, { useState, useEffect } from "react";
import StarRatings from "react-star-ratings";
import { FaStar, FaUser, FaCalendar, FaThumbsUp } from "react-icons/fa";
import { toast } from "react-toastify";
import axios from "axios";
import { Routes, BASE_URL } from "../../constant/api";
import { withInFlightGuard } from "../../utils/inFlightGuard";
import { RATING_GOLD } from "../../config/theme.js";

const Reviews = ({ productId }) => {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [showReviewForm, setShowReviewForm] = useState(false);
  const [newReview, setNewReview] = useState({
    rating: 0,
    title: "",
    comment: "",
  });

  const token = localStorage.getItem("token");

  // Fetch reviews for the product
  const fetchReviews = async () => {
    if (!productId) return;
    
    setLoading(true);
    try {
      const response = await axios.get(
        `${BASE_URL}${Routes.GETPRODUCTREVIEWS}/${productId}`
      );
      setReviews(response.data.reviews || []);
    } catch (error) {
      console.error("Error fetching reviews:", error);
      toast.error("Failed to load reviews");
    } finally {
      setLoading(false);
    }
  };

  // Submit new review
  const submitReview = async (e) => {
    e.preventDefault();
    
    if (!token) {
      toast.error("Please login to submit a review");
      return;
    }

    if (newReview.rating === 0) {
      toast.error("Please select a rating");
      return;
    }

    if (!newReview.title.trim() || !newReview.comment.trim()) {
      toast.error("Please fill in all fields");
      return;
    }

    if (submitting) return;

    setSubmitting(true);
    const { skipped } = await withInFlightGuard(`review-submit:${productId}`, async () => {
      try {
        await axios.post(
          `${BASE_URL}${Routes.ADDREVIEW}`,
          {
            product: productId,
            rating: newReview.rating,
            title: newReview.title,
            comment: newReview.comment,
          },
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        toast.success("Review submitted successfully!");
        setNewReview({ rating: 0, title: "", comment: "" });
        setShowReviewForm(false);
        fetchReviews();
      } catch (error) {
        console.error("Error submitting review:", error);
        toast.error(error.response?.data?.message || "Failed to submit review");
      }
    });
    setSubmitting(false);
    if (skipped) return;
  };

  // Calculate average rating
  const averageRating = reviews.length > 0 
    ? reviews.reduce((sum, review) => sum + review.rating, 0) / reviews.length 
    : 0;

  // Rating distribution
  const ratingDistribution = {
    5: reviews.filter(r => r.rating === 5).length,
    4: reviews.filter(r => r.rating === 4).length,
    3: reviews.filter(r => r.rating === 3).length,
    2: reviews.filter(r => r.rating === 2).length,
    1: reviews.filter(r => r.rating === 1).length,
  };

  useEffect(() => {
    fetchReviews();
  }, [productId]);

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  if (loading) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-2 text-gray-600">Loading reviews...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      {/* Reviews Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8">
        <div>
          <h2 className="text-3xl font-bold mb-2">Customer Reviews</h2>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <StarRatings
                rating={averageRating}
                starRatedColor={RATING_GOLD}
                numberOfStars={5}
                starDimension="20px"
                name="average-rating"
              />
              <span className="font-medium">{(averageRating ?? 0).toFixed(1)}</span>
            </div>
            <span className="text-gray-600">({reviews.length} reviews)</span>
          </div>
        </div>
        
        {token && (
          <button
            onClick={() => setShowReviewForm(!showReviewForm)}
            className="px-6 py-3 bg-black text-white rounded-lg hover:bg-gray-800 transition-colors"
          >
            {showReviewForm ? "Cancel Review" : "Write a Review"}
          </button>
        )}
      </div>

      {/* Rating Distribution */}
      <div className="bg-gray-50 rounded-lg p-6 mb-8">
        <h3 className="font-semibold mb-4">Rating Breakdown</h3>
        <div className="space-y-2">
          {[5, 4, 3, 2, 1].map((rating) => (
            <div key={rating} className="flex items-center gap-3">
              <span className="w-8 text-sm">{rating} stars</span>
              <div className="flex-1 bg-gray-200 rounded-full h-2">
                <div
                  className="bg-yellow-400 h-2 rounded-full"
                  style={{
                    width: `${reviews.length > 0 ? (ratingDistribution[rating] / reviews.length) * 100 : 0}%`
                  }}
                ></div>
              </div>
              <span className="w-12 text-sm text-gray-600">
                {ratingDistribution[rating]}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Review Form */}
      {showReviewForm && (
        <div className="bg-white border border-gray-200 rounded-lg p-6 mb-8">
          <h3 className="text-xl font-semibold mb-4">Write Your Review</h3>
          <form onSubmit={submitReview}>
            <div className="mb-4">
              <label className="block text-sm font-medium mb-2">Rating</label>
              <StarRatings
                rating={newReview.rating}
                starRatedColor={RATING_GOLD}
                numberOfStars={5}
                starDimension="24px"
                starHoverColor={RATING_GOLD}
                changeRating={(rating) => setNewReview({...newReview, rating})}
                name="new-review-rating"
              />
            </div>
            
            <div className="mb-4">
              <label className="block text-sm font-medium mb-2">Title</label>
              <input
                type="text"
                value={newReview.title}
                onChange={(e) => setNewReview({...newReview, title: e.target.value})}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Summarize your experience"
                maxLength={100}
              />
            </div>
            
            <div className="mb-4">
              <label className="block text-sm font-medium mb-2">Comment</label>
              <textarea
                value={newReview.comment}
                onChange={(e) => setNewReview({...newReview, comment: e.target.value})}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                rows="4"
                placeholder="Share your detailed experience with this product..."
                maxLength={500}
              ></textarea>
            </div>
            
            <div className="flex gap-4">
              <button
                type="submit"
                disabled={submitting}
                className="px-6 py-2 bg-black text-white rounded-lg hover:bg-gray-800 transition-colors disabled:opacity-50"
              >
                {submitting ? "Submitting..." : "Submit Review"}
              </button>
              <button
                type="button"
                onClick={() => setShowReviewForm(false)}
                className="px-6 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Reviews List */}
      <div className="space-y-6">
        {reviews.length === 0 ? (
          <div className="text-center py-8">
            <FaStar className="text-gray-300 text-4xl mx-auto mb-4" />
            <p className="text-gray-600">No reviews yet. Be the first to review this product!</p>
          </div>
        ) : (
          reviews.map((review) => (
            <div key={review._id} className="border border-gray-200 rounded-lg p-6">
              <div className="flex justify-between items-start mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center">
                    <FaUser className="text-gray-600" />
                  </div>
                  <div>
                    <h4 className="font-medium">{review.user?.username || "Anonymous"}</h4>
                    <div className="flex items-center gap-2 text-sm text-gray-500">
                      <FaCalendar />
                      <span>{formatDate(review.createdAt)}</span>
                    </div>
                  </div>
                </div>
                <StarRatings
                  rating={review.rating}
                  starRatedColor={RATING_GOLD}
                  numberOfStars={5}
                  starDimension="16px"
                  name={`review-${review._id}`}
                />
              </div>
              
              {review.title && (
                <h5 className="font-semibold mb-2">{review.title}</h5>
              )}
              
              <p className="text-gray-700 leading-relaxed mb-4">{review.comment}</p>
              
              <div className="flex items-center gap-4 text-sm text-gray-500">
                <button className="flex items-center gap-1 hover:text-blue-600 transition-colors">
                  <FaThumbsUp />
                  <span>Helpful</span>
                </button>
                <span>•</span>
                <span>Verified Purchase</span>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Load More Button */}
      {reviews.length > 5 && (
        <div className="text-center mt-8">
          <button className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors">
            Load More Reviews
          </button>
        </div>
      )}
    </div>
  );
};

export default Reviews; 