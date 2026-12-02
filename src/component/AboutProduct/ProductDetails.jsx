import React, { useState, useEffect, useCallback } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import Products from "./Products";
import Reviews from "./Reviews";
import FAQS from "./FAQS";
import { Routes, BASE_URL } from "../../constant/api";
import { resolveProductImageUrl } from "../../utils/productImage";
import { getProductPricing } from "../../utils/productPricing";
import { withInFlightGuard } from "../../utils/inFlightGuard";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { FaHeart, FaPhone, FaEnvelope, FaWhatsapp, FaComments, FaTimes } from "react-icons/fa";


const ProductDetails = () => {
  const [productData, setProductData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const { productId } = useParams();
  const navigate = useNavigate();
  const [inWishlist, setInWishlist] = useState(false);
  const [showContactSupport, setShowContactSupport] = useState(false);
  const [contactForm, setContactForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });
  const [submittingContact, setSubmittingContact] = useState(false);
  const [togglingWishlist, setTogglingWishlist] = useState(false);
  const token = localStorage.getItem("token");

  const getProductById = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await axios.get(
        `${BASE_URL}${Routes.GETPRODUCTBYID}/${productId}`
      );

      if (!response.data.data) {
        throw new Error("Product data not found");
      }

      // Ensure colors and sizes are arrays, default to empty arrays if not provided
      setProductData({
        ...response.data.data,
        colors: response.data.data.colors || [],
        sizes: response.data.data.sizes || [],
      });
    } catch (error) {
      console.error("Error fetching product:", error);
      setError(
        error.response?.data?.message || "Failed to fetch product details"
      );
    } finally {
      setLoading(false);
    }
  }, [productId]);

  useEffect(() => {
    if (productId) {
      getProductById();
    }
  }, [productId, getProductById]);

  useEffect(() => {
    setSelectedImageIndex(0);
  }, [productId]);

  // Check if product is in wishlist on mount (for logged-in users)
  useEffect(() => {
    if (!productData?._id || !token) {
      setInWishlist(false);
      return;
    }
    
    const checkWishlist = async () => {
      try {
        const res = await axios.get(
          `${BASE_URL}${Routes.CHECKWISHLISTITEM}/${productData._id}`,
          { headers: { Authorization: `Bearer ${token}` } }
        );
        
        if (res.data.success) {
          setInWishlist(res.data.isInWishlist);
        } else {
          setInWishlist(false);
        }
      } catch (err) {
        console.error("Error checking wishlist:", err);
        setInWishlist(false);
      }
    };
    
    checkWishlist();
  }, [productData?._id, token]);

  // Toggle wishlist state
  const handleWishlist = async () => {
    if (!token) {
      toast.error("Please login to add items to wishlist");
      return;
    }
    
    if (!productData?._id) {
      toast.error("Product information not available");
      return;
    }

    if (togglingWishlist) return;

    setTogglingWishlist(true);
    const { skipped } = await withInFlightGuard(`wishlist-toggle:${productData._id}`, async () => {
      try {
        if (inWishlist) {
          const response = await axios.delete(`${BASE_URL}${Routes.REMOVEFROMWISHLIST}/${productData._id}`, {
            headers: { Authorization: `Bearer ${token}` },
          });
          
          if (response.data.success) {
            setInWishlist(false);
            toast.success("Removed from wishlist");
          } else {
            toast.error(response.data.message || "Failed to remove from wishlist");
          }
        } else {
          const response = await axios.post(`${BASE_URL}${Routes.ADDTOWISHLIST}`, 
            { productId: productData._id }, 
            { headers: { Authorization: `Bearer ${token}` } }
          );
          
          if (response.data.success) {
            setInWishlist(true);
            toast.success("Added to wishlist");
          } else {
            toast.error(response.data.message || "Failed to add to wishlist");
          }
        }
      } catch (err) {
        console.error("Wishlist error:", err);
        const errorMessage = err.response?.data?.message || "Failed to update wishlist";
        toast.error(errorMessage);
      }
    });
    setTogglingWishlist(false);
    if (skipped) return;
  };

  // Contact Support Functions
  const handleContactFormChange = (e) => {
    setContactForm({
      ...contactForm,
      [e.target.name]: e.target.value
    });
  };

  const handleContactSubmit = async (e) => {
    e.preventDefault();
    setSubmittingContact(true);
    
    try {
      // Simulate contact form submission (replace with actual API call)
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      toast.success("Your message has been sent! We'll get back to you soon.");
      setContactForm({
        name: "",
        email: "",
        subject: "",
        message: ""
      });
      setShowContactSupport(false);
    } catch (error) {
      toast.error("Failed to send message. Please try again.");
    } finally {
      setSubmittingContact(false);
    }
  };

  const openWhatsApp = () => {
    const message = `Hi, I have a question about ${productData?.title} (Product ID: ${productId})`;
    const whatsappUrl = `https://wa.me/923097038239?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  };

  const openEmail = () => {
    const subject = `Question about ${productData?.title}`;
    const body = `Hi,\n\nI have a question about the product: ${productData?.title}\nProduct ID: ${productId}\n\nPlease provide details about your question below:\n\n`;
    const mailtoUrl = `mailto:taimoorhussain279@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    window.open(mailtoUrl);
  };

  const callSupport = () => {
    window.open('tel:+923097038239');
  };

  // Get all images for the product with proper URL construction
  const getProductImages = () => {
    if (productData?.images && productData.images.length > 0) {
      const sorted = [...productData.images].sort((a, b) => {
        if (a.isMain && !b.isMain) return -1;
        if (!a.isMain && b.isMain) return 1;
        return (a.order ?? 0) - (b.order ?? 0);
      });
      return sorted.map((img) => ({
        ...img,
        url: resolveProductImageUrl(img.url),
      }));
    }
    if (productData?.imagePath) {
      return [{ url: resolveProductImageUrl(productData.imagePath), isMain: true }];
    }
    return [];
  };

  const productImages = getProductImages();
  const pricing = getProductPricing(productData);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <div className="animate-pulse flex space-x-4">
          <div className="flex-1 space-y-6 py-1">
            <div className="h-10 bg-gray-300 rounded w-3/4"></div>
            <div className="space-y-3">
              <div className="grid grid-cols-3 gap-4">
                <div className="h-5 bg-gray-300 rounded col-span-2"></div>
                <div className="h-5 bg-gray-300 rounded col-span-1"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center mt-10">
        <p className="text-red-500">{error}</p>
        <button
          onClick={() => window.location.reload()}
          className="mt-4 px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
        >
          Retry
        </button>
      </div>
    );
  }

  if (!productData) {
    return (
      <div className="text-center mt-10">
        <p className="text-gray-500">Product not found</p>
        <button
          onClick={() => navigate("/products")}
          className="mt-4 px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
        >
          Browse Products
        </button>
      </div>
    );
  }

  return (
    <>
      <ToastContainer
        position="top-right"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
      />

      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Breadcrumb */}
          <nav className="flex mb-8" aria-label="Breadcrumb">
            <ol className="inline-flex items-center space-x-1 md:space-x-3">
              <li className="inline-flex items-center">
                <button
                  onClick={() => navigate("/Shop")}
                  className="inline-flex items-center text-sm font-medium text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400"
                >
                  <svg className="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M10.707 2.293a1 1 0 00-1.414 0l-7 7a1 1 0 001.414 1.414L4 10.414V17a1 1 0 001 1h2a1 1 0 001-1v-2a1 1 0 011-1h2a1 1 0 011 1v2a1 1 0 001 1h2a1 1 0 001-1v-6.586l.293.293a1 1 0 001.414-1.414l-7-7z" />
                  </svg>
                  Shop
                </button>
              </li>
              <li>
                <div className="flex items-center">
                  <svg className="w-6 h-6 text-gray-400" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
                  </svg>
                  <span className="ml-1 text-sm font-medium text-gray-500 dark:text-gray-400 md:ml-2">{productData.category}</span>
                </div>
              </li>
              <li aria-current="page">
                <div className="flex items-center">
                  <svg className="w-6 h-6 text-gray-400" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
                  </svg>
                  <span className="ml-1 text-sm font-medium text-gray-500 dark:text-gray-400 md:ml-2">{productData.title}</span>
                </div>
              </li>
            </ol>
          </nav>

          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl dark:shadow-gray-950/40 overflow-hidden">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-0">
              {/* Image Gallery Section */}
              <div className="relative bg-gray-100 dark:bg-gray-900 p-8">
                {/* Wishlist Button */}
                {productData && (
                  <button
                    className="absolute top-6 right-6 z-20 focus:outline-none group"
                    onClick={handleWishlist}
                    title={inWishlist ? "Remove from wishlist" : "Add to wishlist"}
                    disabled={!token || togglingWishlist}
                  >
                    <div className="w-12 h-12 bg-white/90 hover:bg-red-50 rounded-full flex items-center justify-center shadow-lg transition-all duration-200 group-hover:scale-110">
                      <FaHeart
                        size={24}
                        className={`transition-all duration-200 ${
                          inWishlist ? "text-red-500 fill-current" : "text-gray-600"
                        }`}
                      />
                    </div>
                  </button>
                )}

                {/* Main Image */}
                <div className="relative mb-6">
                  {productImages.length > 0 ? (
                    <div className="aspect-square rounded-xl overflow-hidden bg-white dark:bg-gray-800">
                      <img
                        src={productImages[selectedImageIndex]?.url}
                        alt={productData.title}
                        className="w-full h-full object-cover transition-all duration-300 hover:scale-105"
                        onError={(e) => {
                          e.target.src = "/placeholder-image.jpg";
                        }}
                      />
                    </div>
                  ) : (
                    <div className="aspect-square bg-gray-200 dark:bg-gray-700 rounded-xl flex items-center justify-center">
                      <p className="text-gray-500 dark:text-gray-400">No image available</p>
                    </div>
                  )}
                </div>

                {/* Thumbnail Gallery */}
                {productImages.length > 1 && (
                  <div className="grid grid-cols-4 gap-3">
                    {productImages.map((image, index) => (
                      <button
                        key={index}
                        onClick={() => setSelectedImageIndex(index)}
                        className={`aspect-square rounded-lg overflow-hidden border-2 transition-all duration-200 ${
                          selectedImageIndex === index
                            ? "border-blue-500 ring-2 ring-blue-200 dark:ring-blue-900"
                            : "border-gray-200 dark:border-gray-600 hover:border-gray-300 dark:hover:border-gray-500"
                        }`}
                      >
                        <img
                          src={image.url}
                          alt={`${productData.title} - Image ${index + 1}`}
                          className="w-full h-full object-cover"
                          onError={(e) => {
                            e.target.src = "/placeholder-image.jpg";
                          }}
                        />
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Product Information Section */}
              <div className="p-8 lg:p-12">
                {/* Product Header */}
                <div className="mb-6">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="px-3 py-1 bg-blue-100 dark:bg-blue-900/40 text-blue-800 dark:text-blue-300 text-xs font-medium rounded-full">
                      {productData.category}
                    </span>
                    {productData.tags && productData.tags.length > 0 && (
                      <span className="px-3 py-1 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 text-xs font-medium rounded-full">
                        {productData.tags[0]}
                      </span>
                    )}
                  </div>
                  
                  <h1 className="text-3xl lg:text-4xl font-bold text-gray-900 dark:text-gray-100 mb-3">
                    {productData.title}
                  </h1>
                  
                  {/* Rating */}
                  <div className="flex items-center gap-3 mb-4">
                    <div className="flex items-center">
                      <div className="flex text-yellow-400">
                        {[...Array(5)].map((_, i) => (
                          <svg
                            key={i}
                            className={`w-5 h-5 ${
                              i < Math.floor(productData.rating?.average || 0) 
                                ? "text-yellow-400 fill-current" 
                                : "text-gray-300"
                            }`}
                            viewBox="0 0 20 20"
                          >
                            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                          </svg>
                        ))}
                      </div>
                      <span className="ml-2 text-sm text-gray-600 dark:text-gray-400">
                        {productData.rating?.average?.toFixed(1) || "0.0"} ({productData.rating?.count || 0} reviews)
                      </span>
                    </div>
                  </div>
                </div>

                {/* Price Section */}
                <div className="mb-8">
                  <div className="flex items-baseline gap-4">
                    <span className="text-4xl font-bold text-gray-900 dark:text-gray-100">
                      $ {pricing.salePrice.toLocaleString()}
                    </span>
                    {pricing.hasDiscount && (
                      <>
                        <span className="text-2xl text-gray-400 line-through">
                          $ {pricing.originalPrice.toLocaleString()}
                        </span>
                        <span className="bg-red-100 text-red-800 px-3 py-1 rounded-full text-sm font-semibold">
                          {pricing.discountPercent}% OFF
                        </span>
                      </>
                    )}
                  </div>
                  {pricing.hasDiscount && (
                    <p className="text-sm text-green-600 mt-2">
                      You save $ {pricing.savings.toLocaleString()}
                    </p>
                  )}
                </div>

                {/* Description */}
                <div className="mb-8">
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-3">Description</h3>
                  <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                    {productData.description}
                  </p>
                </div>

                {/* Product Features */}
                <div className="mb-8">
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-3">Features</h3>
                  <ul className="space-y-2">
                    <li className="flex items-center text-gray-700 dark:text-gray-300">
                      <svg className="w-5 h-5 text-green-500 mr-3" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                      Premium quality fabric
                    </li>
                    <li className="flex items-center text-gray-700 dark:text-gray-300">
                      <svg className="w-5 h-5 text-green-500 mr-3" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                      Comfortable fit
                    </li>
                    <li className="flex items-center text-gray-700 dark:text-gray-300">
                      <svg className="w-5 h-5 text-green-500 mr-3" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                      Multiple color options
                    </li>
                    <li className="flex items-center text-gray-700 dark:text-gray-300">
                      <svg className="w-5 h-5 text-green-500 mr-3" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                      Various sizes available
                    </li>
                  </ul>
                </div>

                {/* Add to Cart Component */}
                <div className="border-t border-gray-200 dark:border-gray-700 pt-8">
                  <Products Data={productData} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Reviews Section */}
      <div className="mt-16">
        <Reviews productId={productId} />
      </div>

      {/* FAQ Section */}
      <div className="mt-16">
        <FAQS />
      </div>

      {/* Contact Support Section */}
      <div className="mt-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl dark:shadow-gray-950/40 p-8">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-gray-100 mb-2">Need Help?</h2>
            <p className="text-gray-600 dark:text-gray-400">We're here to help you with any questions about this product</p>
          </div>
          
          {/* Quick Contact Options */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <button
              onClick={callSupport}
              className="group flex flex-col items-center justify-center gap-4 p-6 bg-gradient-to-br from-green-50 to-green-100 hover:from-green-100 hover:to-green-200 rounded-xl transition-all duration-200 transform hover:scale-105"
            >
              <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center group-hover:bg-green-600 transition-colors">
                <FaPhone className="text-white text-xl" />
              </div>
              <div className="text-center">
                <p className="font-semibold text-green-800 text-lg">Call Us</p>
                <p className="text-sm text-green-600">+92 309 7038239</p>
              </div>
            </button>
            
            <button
              onClick={openWhatsApp}
              className="group flex flex-col items-center justify-center gap-4 p-6 bg-gradient-to-br from-green-50 to-green-100 hover:from-green-100 hover:to-green-200 rounded-xl transition-all duration-200 transform hover:scale-105"
            >
              <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center group-hover:bg-green-600 transition-colors">
                <FaWhatsapp className="text-white text-xl" />
              </div>
              <div className="text-center">
                <p className="font-semibold text-green-800 text-lg">WhatsApp</p>
                <p className="text-sm text-green-600">Chat with us</p>
              </div>
            </button>
            
            <button
              onClick={() => setShowContactSupport(true)}
              className="group flex flex-col items-center justify-center gap-4 p-6 bg-gradient-to-br from-blue-50 to-blue-100 hover:from-blue-100 hover:to-blue-200 rounded-xl transition-all duration-200 transform hover:scale-105"
            >
              <div className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center group-hover:bg-blue-600 transition-colors">
                <FaComments className="text-white text-xl" />
              </div>
              <div className="text-center">
                <p className="font-semibold text-blue-800 text-lg">Contact Form</p>
                <p className="text-sm text-blue-600">Send us a message</p>
              </div>
            </button>

            <button
              onClick={openEmail}
              className="group flex flex-col items-center justify-center gap-4 p-6 bg-gradient-to-br from-purple-50 to-purple-100 hover:from-purple-100 hover:to-purple-200 rounded-xl transition-all duration-200 transform hover:scale-105"
            >
              <div className="w-12 h-12 bg-purple-500 rounded-full flex items-center justify-center group-hover:bg-purple-600 transition-colors">
                <FaEnvelope className="text-white text-xl" />
              </div>
              <div className="text-center">
                <p className="font-semibold text-purple-800 text-lg">Email</p>
                <p className="text-sm text-purple-600">taimoorhussain279@gmail.com</p>
              </div>
            </button>
          </div>

          {/* Additional Info */}
          <div className="bg-gray-50 rounded-xl p-6 text-center">
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Customer Support Hours</h3>
            <p className="text-gray-600">Monday - Sunday: 9 AM - 9 PM (PKT)</p>
            <p className="text-gray-600">Emergency Support: 24/7 Available</p>
          </div>
        </div>
      </div>



      {/* Contact Support Modal */}
      {showContactSupport && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white dark:bg-gray-800 rounded-lg max-w-md w-full max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center p-6 border-b">
              <h3 className="text-xl font-semibold">Contact Support</h3>
              <button
                onClick={() => setShowContactSupport(false)}
                className="text-gray-400 hover:text-gray-600"
              >
                <FaTimes size={20} />
              </button>
            </div>
            
            <form onSubmit={handleContactSubmit} className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Name *
                </label>
                <input
                  type="text"
                  name="name"
                  value={contactForm.name}
                  onChange={handleContactFormChange}
                  required
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Your name"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Email *
                </label>
                <input
                  type="email"
                  name="email"
                  value={contactForm.email}
                  onChange={handleContactFormChange}
                  required
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="your.email@example.com"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Subject *
                </label>
                <input
                  type="text"
                  name="subject"
                  value={contactForm.subject}
                  onChange={handleContactFormChange}
                  required
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="What's your question about?"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Message *
                </label>
                <textarea
                  name="message"
                  value={contactForm.message}
                  onChange={handleContactFormChange}
                  required
                  rows={4}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Please provide details about your question..."
                />
              </div>
              
              <div className="flex gap-3 pt-4">
                <button
                  type="button"
                  onClick={() => setShowContactSupport(false)}
                  className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={submittingContact}
                  className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  {submittingContact ? "Sending..." : "Send Message"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
};

export default ProductDetails;
