import React, { useEffect, useState } from "react";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { wishlistService } from "../../services/apiService";
import { withInFlightGuard } from "../../utils/inFlightGuard";
import { resolveProductImageUrl } from "../../utils/productImage";

const Wishlist = () => {
  const [wishlist, setWishlist] = useState([]);
  const [loading, setLoading] = useState(false);
  const [removingId, setRemovingId] = useState(null);

  const fetchWishlist = async () => {
    setLoading(true);
    try {
      const res = await wishlistService.getWishlist();
      // Handle different possible data structures
      const wishlistData = res.wishlist?.items || 
                          res.wishlist || 
                          res.items || 
                          [];
      setWishlist(wishlistData);
    } catch (err) {
      console.error("Error fetching wishlist:", err);
    } finally {
      setLoading(false);
    }
  };

  const removeFromWishlist = async (productId) => {
    if (removingId === productId) return;
    setRemovingId(productId);
    const { skipped } = await withInFlightGuard(`wishlist-remove:${productId}`, async () => {
      try {
        await wishlistService.removeFromWishlist(productId);
        fetchWishlist();
      } catch (err) {
        console.error("Error removing from wishlist:", err);
      }
    });
    setRemovingId(null);
    if (skipped) return;
  };

  useEffect(() => {
    fetchWishlist();
  }, []);

  return (
    <div className="p-4">
      <ToastContainer />
      <h2 className="text-2xl font-bold mb-6">Your Wishlist</h2>
      {loading ? (
        <div className="flex justify-center items-center py-8">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
          <span className="ml-3 text-gray-600">Loading wishlist...</span>
        </div>
      ) : wishlist.length === 0 ? (
        <div className="text-center py-8">
          <p className="text-gray-600 text-lg">No items in wishlist.</p>
          <p className="text-gray-500 text-sm mt-2">Start adding products to your wishlist!</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {wishlist.map((item) => {
            // Handle different data structures
            const product = item.product || item;
            const productId = product._id || item._id;
            const productTitle = product.title || "Unknown Product";
            const productPrice = product.price || 0;
            const productImage = product.images?.[0]?.url || product.imagePath || null;
            
            return (
              <div key={productId} className="border rounded-lg p-4 hover:shadow-md transition-shadow">
                <div className="flex flex-col h-full">
                  <img
                    src={resolveProductImageUrl(productImage) || "/placeholder-image.jpg"}
                    alt={productTitle}
                    className="w-full h-32 object-cover rounded mb-3"
                    onError={(e) => {
                      e.target.src = "/placeholder-image.jpg";
                    }}
                  />
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-900 mb-2 line-clamp-2">
                      {productTitle}
                    </h3>
                    <p className="text-blue-600 font-bold mb-3">
                      $ {productPrice.toFixed(2)}
                    </p>
                  </div>
                  <div className="flex gap-2">
                    <button
                      className="flex-1 px-3 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 text-sm font-medium"
                      onClick={() => window.open(`/productDetails/${productId}`, '_blank')}
                    >
                      View Details
                    </button>
                    <button
                      className="px-3 py-2 bg-red-500 text-white rounded hover:bg-red-700 text-sm font-medium disabled:opacity-50 disabled:cursor-not-allowed"
                      onClick={() => removeFromWishlist(productId)}
                      disabled={removingId === productId}
                    >
                      {removingId === productId ? "Removing..." : "Remove"}
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default Wishlist;
