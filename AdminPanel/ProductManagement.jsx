import { useState, useEffect } from "react";
import { Plus, Trash2, Search, X, Edit, Star } from "react-feather";
import { BASE_URL, Routes } from "../src/constant/api";
import { resolveProductImage, resolveProductImageUrl, PRODUCT_IMAGE_PLACEHOLDER, handleProductImageError } from "../src/utils/productImage";
import { getProductPricing } from "../src/utils/productPricing";
import axios from "axios";
import { adminInput, adminCardHeader } from "./adminStyles";

const ProductManagement = () => {
  const [isAddingProduct, setIsAddingProduct] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [toasts, setToasts] = useState([]);
  const [refreshTrigger, setRefreshTrigger] = useState(false);
  const [products, setProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [hex, setHex] = useState("#000000");
  const [colorName, setColorName] = useState("");

  const categories = ["Men", "Women", "Child"];

  const initialProductState = {
    title: "",
    price: "",
    discountPrice: "",
    description: "",
    category: "",
    Colors: [],
    Size: [],
    newColor: "",
    newSize: "",
    images: [], // Changed from single image to array
    _id: null,
  };

  const [newProduct, setNewProduct] = useState(initialProductState);

  const showToast = (title, description, type = "success") => {
    const id = Date.now();
    setToasts((prev) => [...prev, { id, title, description, type }]);

    setTimeout(() => {
      setToasts((prev) => prev.filter((toast) => toast.id !== id));
    }, 5000);
  };

  const resetForm = () => {
    // Clean up image previews
    newProduct.images.forEach(img => {
      if (img.preview && typeof img.preview === "string") {
        URL.revokeObjectURL(img.preview);
      }
    });
    setNewProduct(initialProductState);
    setColorName("");
    setHex("#000000");
    setIsAddingProduct(false);
  };

  const fetchProducts = async () => {
    setIsLoading(true);
    try {
      const token = localStorage.getItem("token");
      if (!token) {
        throw new Error("Authentication token not found");
      }

      const response = await axios.get(BASE_URL + Routes.ADDPRODUCT + "?limit=100", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
        timeout: 10000, // 10 seconds timeout
      });

      if (!response.data?.success) {
        throw new Error(response.data?.message || "Failed to fetch products");
      }

      setProducts(response.data.products || []);
    } catch (error) {
      console.error("Error fetching products:", error);
      const errorMessage =
        error.response?.data?.message ||
        error.message ||
        "Failed to fetch products. Please try again later.";
      showToast("Error", errorMessage, "error");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, [refreshTrigger]);

  const handleImageUpload = async (file) => {
    if (!file) return null;

    // Validate image file
    const validTypes = ["image/jpeg", "image/png", "image/webp"];
    const maxSize = 5 * 1024 * 1024; // 5MB

    if (!validTypes.includes(file.type)) {
      throw new Error("Only JPG, PNG, and WebP images are allowed");
    }

    if (file.size > maxSize) {
      throw new Error("Image size must be less than 5MB");
    }

    const formData = new FormData();
    formData.append("image", file);

    const token = localStorage.getItem("token");
    const response = await axios.post(
      BASE_URL + Routes.UPLOADIMAGE,
      formData,
      {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "multipart/form-data",
        },
        timeout: 30000, // 30 seconds for upload
      }
    );

    if (!response.data?.success) {
      throw new Error(response.data?.message || "Failed to upload image");
    }

    console.log("Image upload response:", response.data);

    const result = {
      url: response.data.imageUrl,
      publicId: response.data.imagePublicId,
    };

    console.log("Returning image data:", result);
    return result;
  };

  const handleAddColor = () => {
    const name = colorName.trim();
    if (!name) {
      showToast("Error", "Enter a color name before adding", "error");
      return;
    }

    setNewProduct((prev) => ({
      ...prev,
      Colors: [...prev.Colors, { name, hexCode: hex, available: true }],
    }));
    setColorName("");
    setHex("#000000");
  };

  const validateProduct = () => {
    if (!newProduct.title.trim()) {
      showToast("Error", "Product title is required", "error");
      return false;
    }
    if (!newProduct.price || newProduct.price <= 0) {
      showToast("Error", "Valid product price is required", "error");
      return false;
    }
    if (
      newProduct.discountPrice &&
      Number(newProduct.discountPrice) >= Number(newProduct.price)
    ) {
      showToast(
        "Error",
        "Discount price must be less than the regular price",
        "error"
      );
      return false;
    }
    if (!newProduct.description.trim()) {
      showToast("Error", "Product description is required", "error");
      return false;
    }
    if (!newProduct.category) {
      showToast("Error", "Product category is required", "error");
      return false;
    }
    if (newProduct.images.length === 0) {
      showToast("Error", "At least one image is required", "error");
      return false;
    }
    if (newProduct.images.length > 4) {
      showToast("Error", "Maximum 4 images allowed", "error");
      return false;
    }
    // Check if exactly one main image
    const mainImages = newProduct.images.filter(img => img.isMain);
    if (mainImages.length !== 1) {
      showToast("Error", "Exactly one main image is required", "error");
      return false;
    }
    return true;
  };

  const handleAddProduct = async () => {
    if (!validateProduct()) return;

    try {
      setIsLoading(true);

      // Upload all images first
      const uploadedImages = [];
      for (let i = 0; i < newProduct.images.length; i++) {
        const img = newProduct.images[i];
        let imageData;

        if (img.file) {
          // New image file needs to be uploaded
          imageData = await handleImageUpload(img.file);
        } else {
          // Existing image (for editing)
          imageData = {
            url: img.url,
            publicId: img.publicId,
          };
        }

        uploadedImages.push({
          ...imageData,
          isMain: img.isMain,
          order: img.isMain ? 0 : i,
        });
      }

      const productData = {
        title: newProduct.title,
        price: Number(newProduct.price),
        discountPrice: newProduct.discountPrice ? Number(newProduct.discountPrice) : undefined,
        description: newProduct.description,
        category: newProduct.category,
        colors: newProduct.Colors,
        sizes: newProduct.Size,
        tags: [],
        isFeatured: false,
        images: uploadedImages,
      };

      console.log("Sending product data to backend:", JSON.stringify(productData, null, 2));

      const token = localStorage.getItem("token");
      const response = await axios.post(
        BASE_URL + Routes.ADDPRODUCT,
        productData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
          timeout: 30000,
        }
      );

      console.log("Backend response:", response.data);

      if (response.data?.success) {
        showToast("Success", "Product added successfully!");
        resetForm();
        setRefreshTrigger((prev) => !prev);
      } else {
        throw new Error(response.data?.message || "Failed to add product");
      }
    } catch (error) {
      console.error("Error adding product:", error);
      const errorMessage =
        error.response?.data?.message ||
        error.message ||
        "Failed to add product. Please try again.";
      showToast("Error", errorMessage, "error");
    } finally {
      setIsLoading(false);
    }
  };

  const handleUpdateProduct = async (id) => {
    console.log("handleUpdateProduct called with id:", id);
    console.log("newProduct._id:", newProduct._id);
    
    if (!id) {
      console.error("No ID provided for update");
      showToast("Error", "Product ID is missing", "error");
      return;
    }
    
    if (!validateProduct()) return;

    try {
      setIsLoading(true);

      // Upload all images first
      const uploadedImages = [];
      for (let i = 0; i < newProduct.images.length; i++) {
        const img = newProduct.images[i];
        let imageData;

        if (img.file) {
          // New image file needs to be uploaded
          imageData = await handleImageUpload(img.file);
        } else {
          // Existing image (for editing)
          imageData = {
            url: img.url,
            publicId: img.publicId,
          };
        }

        uploadedImages.push({
          ...imageData,
          isMain: img.isMain,
          order: img.isMain ? 0 : i,
        });
      }

      const productData = {
        title: newProduct.title,
        price: Number(newProduct.price),
        discountPrice: newProduct.discountPrice ? Number(newProduct.discountPrice) : undefined,
        description: newProduct.description,
        category: newProduct.category,
        colors: newProduct.Colors,
        sizes: newProduct.Size,
        tags: [],
        isFeatured: false,
        images: uploadedImages,
      };

      const updateUrl = `${BASE_URL}${Routes.ADDPRODUCT}/${id}`;
      console.log("Update URL:", updateUrl);

      const token = localStorage.getItem("token");
      const response = await axios.put(
        updateUrl,
        productData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
          timeout: 30000,
        }
      );

      console.log("Backend response:", response.data);

      if (response.data?.success) {
        showToast("Success", "Product updated successfully!");
        resetForm();
        setRefreshTrigger((prev) => !prev);
      } else {
        throw new Error(response.data?.message || "Failed to update product");
      }
    } catch (error) {
      console.error("Error updating product:", error);
      const errorMessage =
        error.response?.data?.message ||
        error.message ||
        "Failed to update product. Please try again.";
      showToast("Error", errorMessage, "error");
    } finally {
      setIsLoading(false);
    }
  };

  const handleDeleteProduct = async (id) => {
    if (!window.confirm("Are you sure you want to delete this product?")) {
      return;
    }

    try {
      setIsLoading(true);
      const token = localStorage.getItem("token");
      const response = await axios.delete(
        `${BASE_URL}${Routes.ADDPRODUCT}/${id}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
          timeout: 10000,
        }
      );

      if (response.data?.success) {
        showToast("Success", "Product deleted successfully!");
        setRefreshTrigger((prev) => !prev);
      } else {
        throw new Error(response.data?.message || "Failed to delete product");
      }
    } catch (error) {
      console.error("Error deleting product:", error);
      const errorMessage =
        error.response?.data?.message ||
        error.message ||
        "Failed to delete product. Please try again.";
      showToast("Error", errorMessage, "error");
    } finally {
      setIsLoading(false);
    }
  };

  const handleEditProduct = (product) => {
    console.log("handleEditProduct called with product:", product);
    console.log("Product ID:", product._id);
    
    // Clean up existing image previews
    newProduct.images.forEach(img => {
      if (img.preview && typeof img.preview === "string") {
        URL.revokeObjectURL(img.preview);
      }
    });

    setNewProduct({
      title: product.title || "",
      price: product.price || "",
      discountPrice: product.discountPrice || "",
      description: product.description || "",
      category: product.category || "",
      Colors: product.colors || [],
      Size: product.sizes || [],
      newColor: "",
      newSize: "",
      images: product.images ? product.images.map(img => ({
        url: img.url,
        publicId: img.publicId,
        isMain: img.isMain,
        preview: img.url
      })) : [],
      _id: product._id,
    });
    setColorName("");
    setHex("#000000");
    setIsAddingProduct(true);
  };

  const openAddProductForm = () => {
    resetForm();
    setIsAddingProduct(true);
  };

  const handleImageChange = (e) => {
    const files = Array.from(e.target.files || []);
    if (files.length === 0) return;

    const validTypes = ["image/jpeg", "image/png", "image/webp"];
    const maxSize = 5 * 1024 * 1024;

    for (const file of files) {
      if (!validTypes.includes(file.type)) {
        showToast("Error", "Only JPG, PNG, and WebP images are allowed", "error");
        return;
      }
      if (file.size > maxSize) {
        showToast("Error", "Image size must be less than 5MB", "error");
        return;
      }
    }

    setNewProduct((prev) => {
      const slotsLeft = 4 - prev.images.length;
      if (slotsLeft <= 0) {
        showToast("Error", "Maximum 4 images allowed", "error");
        return prev;
      }

      const filesToAdd = files.slice(0, slotsLeft);
      const hasMainAlready = prev.images.some((img) => img.isMain);

      const newImages = filesToAdd.map((file, index) => ({
        file,
        preview: URL.createObjectURL(file),
        isMain: !hasMainAlready && index === 0,
        url: "",
        publicId: "",
      }));

      return {
        ...prev,
        images: [...prev.images, ...newImages],
      };
    });

    e.target.value = "";
  };

  const handleRemoveImage = (index) => {
    const imageToRemove = newProduct.images[index];
    
    // Clean up preview URL
    if (imageToRemove.preview && typeof imageToRemove.preview === "string") {
      URL.revokeObjectURL(imageToRemove.preview);
    }

    const updatedImages = newProduct.images.filter((_, i) => i !== index);
    
    // If we removed the main image and there are other images, make the first one main
    if (imageToRemove.isMain && updatedImages.length > 0) {
      updatedImages[0].isMain = true;
    }

    setNewProduct(prev => ({
      ...prev,
      images: updatedImages
    }));
  };

  const handleSetMainImage = (index) => {
    const updatedImages = newProduct.images.map((img, i) => ({
      ...img,
      isMain: i === index
    }));

    setNewProduct(prev => ({
      ...prev,
      images: updatedImages
    }));
  };

  const filteredProducts = products.filter((product) => {
    const searchLower = searchTerm.toLowerCase();
    return (
      product.title?.toLowerCase().includes(searchLower) ||
      product.description?.toLowerCase().includes(searchLower) ||
      product.category?.toLowerCase().includes(searchLower)
    );
  });

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md max-w-7xl mx-auto my-8">
      {/* Toast notifications */}
      <div className="fixed top-4 right-4 space-y-2 z-50">
        {toasts.map((toast) => (
          <div
            key={toast.id}
            className={`p-4 rounded-md shadow-lg border-l-4 transition-opacity duration-500 ${
              toast.type === "success"
                ? "bg-green-50 dark:bg-green-900/30 border-green-500 text-green-700 dark:text-green-300"
                : "bg-red-50 dark:bg-red-900/30 border-red-500 text-red-700 dark:text-red-300"
            }`}
          >
            <h3 className="font-semibold">{toast.title}</h3>
            <p className="text-sm">{toast.description}</p>
          </div>
        ))}
      </div>

      {/* Header */}
      <div className="p-6 border-b border-sem-border-default dark:border-sem-border-default-dark flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100">Product Management</h2>
          <p className="text-gray-600 dark:text-gray-400">
            {products.length} product{products.length !== 1 ? "s" : ""}
            {isLoading && (
              <span className="ml-2 text-blue-500">Loading...</span>
            )}
          </p>
        </div>
        <button
          onClick={openAddProductForm}
          className="flex items-center bg-primary-600 hover:bg-primary-700 text-white px-4 py-2 rounded-md transition-colors disabled:bg-primary-400"
          disabled={isLoading}
        >
          <Plus className="h-4 w-4 mr-2" />
          Add Product
        </button>
      </div>

      <div className="p-6">
        {/* Search Bar */}
        <div className="mb-6">
          <div className="relative w-full max-w-md">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400 dark:text-gray-500" />
            <input
              type="text"
              placeholder="Search products..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className={`w-full pl-10 pr-4 py-2 ${adminInput} disabled:bg-gray-100 dark:disabled:bg-gray-800`}
              disabled={isLoading}
            />
          </div>
        </div>

        {/* Add/Edit Product Form */}
        {isAddingProduct && (
          <div className="mb-8 p-6 border border-sem-border-default dark:border-sem-border-default-dark rounded-lg bg-gray-50 dark:bg-gray-800">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-semibold">
                {newProduct._id ? "Edit Product" : "Add New Product"}
              </h3>
              <button
                onClick={resetForm}
                className="text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Basic Information */}
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Product Title *
                  </label>
                  <input
                    type="text"
                    value={newProduct.title}
                    onChange={(e) =>
                      setNewProduct({ ...newProduct, title: e.target.value })
                    }
                    className={`w-full ${adminInput}`}
                    placeholder="Enter product title"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Regular Price (USD) *
                  </label>
                  <input
                    type="number"
                    value={newProduct.price}
                    onChange={(e) =>
                      setNewProduct({ ...newProduct, price: e.target.value })
                    }
                    className={`w-full ${adminInput}`}
                    placeholder="0.00"
                    min="0"
                    step="0.01"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Sale Price (USD)
                  </label>
                  <input
                    type="number"
                    value={newProduct.discountPrice}
                    onChange={(e) =>
                      setNewProduct({ ...newProduct, discountPrice: e.target.value })
                    }
                    className={`w-full ${adminInput}`}
                    placeholder="0.00"
                    min="0"
                    step="0.01"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Category *
                  </label>
                  <select
                    value={newProduct.category}
                    onChange={(e) =>
                      setNewProduct({ ...newProduct, category: e.target.value })
                    }
                    className={`w-full ${adminInput}`}
                  >
                    <option value="">Select category</option>
                    {categories.map((category) => (
                      <option key={category} value={category}>
                        {category}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Description and Images */}
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Description *
                  </label>
                  <textarea
                    value={newProduct.description}
                    onChange={(e) =>
                      setNewProduct({ ...newProduct, description: e.target.value })
                    }
                    rows="4"
                    className={`w-full ${adminInput}`}
                    placeholder="Enter product description"
                  />
                </div>

                {/* Image Upload */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Product Images * (Max 4: 1 main + 3 sub)
                  </label>
                  
                  {/* Image Upload Input */}
                  {newProduct.images.length < 4 && (
                    <div className="mb-4">
                      <input
                        type="file"
                        multiple
                        accept="image/*"
                        onChange={handleImageChange}
                        className={`w-full ${adminInput}`}
                      />
                      <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                        Select up to {4 - newProduct.images.length} more image(s)
                      </p>
                    </div>
                  )}

                  {/* Image Preview Grid */}
                  {newProduct.images.length > 0 && (
                    <div className="grid grid-cols-2 gap-4">
                      {newProduct.images.map((image, index) => (
                        <div key={index} className="relative group">
                          <img
                            src={image.preview || resolveProductImageUrl(image.url)}
                            alt={`Product ${index + 1}`}
                            className="w-full h-32 object-cover rounded-lg border"
                          />
                          
                          {/* Main Image Badge */}
                          {image.isMain && (
                            <div className="absolute top-2 left-2 bg-blue-500 text-white px-2 py-1 rounded-full text-xs flex items-center">
                              <Star className="h-3 w-3 mr-1" />
                              Main
                            </div>
                          )}
                          
                          {/* Action Buttons */}
                          <div className="absolute inset-0 bg-black bg-opacity-50 opacity-0 group-hover:opacity-100 transition-opacity rounded-lg flex items-center justify-center space-x-2">
                            {!image.isMain && (
                              <button
                                onClick={() => handleSetMainImage(index)}
                                className="bg-primary-500 text-white p-2 rounded-full hover:bg-primary-600 transition-colors"
                                title="Set as main image"
                              >
                                <Star className="h-4 w-4" />
                              </button>
                            )}
                            <button
                              onClick={() => handleRemoveImage(index)}
                              className="bg-red-500 text-white p-2 rounded-full hover:bg-red-600 transition-colors"
                              title="Remove image"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Colors and Sizes */}
            <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Colors */}
              <div>
                <h4 className="font-medium text-gray-700 dark:text-gray-300 mb-3">Colors</h4>
                <div className="space-y-3">
                  {newProduct.Colors.map((color, index) => (
                    <div key={index} className="flex items-center space-x-2">
                      <div
                        className="w-6 h-6 rounded-full border"
                        style={{ backgroundColor: color.hexCode }}
                      ></div>
                      <span className="flex-1">{color.name}</span>
                      <button
                        type="button"
                        onClick={() =>
                          setNewProduct((prev) => ({
                            ...prev,
                            Colors: prev.Colors.filter((_, i) => i !== index),
                          }))
                        }
                        className="text-red-500 hover:text-red-700"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  ))}
                  <div className="flex space-x-2">
                    <input
                      type="text"
                      value={colorName}
                      onChange={(e) => setColorName(e.target.value)}
                      placeholder="Color name"
                      className={`flex-1 ${adminInput}`}
                    />
                    <input
                      type="color"
                      value={hex}
                      onChange={(e) => setHex(e.target.value)}
                      className="w-12 h-10 cursor-pointer rounded border border-gray-300 dark:border-gray-600 bg-transparent p-1"
                      title="Pick a color"
                    />
                    <button
                      type="button"
                      onClick={handleAddColor}
                      className="px-3 py-2 bg-primary-500 text-white rounded-md hover:bg-primary-600 transition-colors"
                    >
                      Add
                    </button>
                  </div>
                </div>
              </div>

              {/* Sizes */}
              <div>
                <h4 className="font-medium text-gray-700 dark:text-gray-300 mb-3">Sizes</h4>
                <div className="space-y-3">
                  {newProduct.Size.map((size, index) => (
                    <div key={index} className="flex items-center space-x-2">
                      <span className="flex-1">{size.size} (Stock: {size.stock})</span>
                      <button
                        onClick={() =>
                          setNewProduct({
                            ...newProduct,
                            Size: newProduct.Size.filter((_, i) => i !== index),
                          })
                        }
                        className="text-red-500 hover:text-red-700"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  ))}
                  <div className="flex space-x-2">
                    <select
                      value={newProduct.newSize}
                      onChange={(e) =>
                        setNewProduct({ ...newProduct, newSize: e.target.value })
                      }
                      className={`flex-1 ${adminInput}`}
                    >
                      <option value="">Select size</option>
                      {["XS", "S", "M", "L", "XL", "XXL", "XXXL"].map((size) => (
                        <option key={size} value={size}>
                          {size}
                        </option>
                      ))}
                    </select>
                    <input
                      type="number"
                      value={newProduct.newSizeStock || ""}
                      onChange={(e) =>
                        setNewProduct({ ...newProduct, newSizeStock: e.target.value })
                      }
                      placeholder="Stock"
                      min="0"
                      className={`w-20 ${adminInput}`}
                    />
                    <button
                      onClick={() => {
                        if (newProduct.newSize && newProduct.newSizeStock) {
                          setNewProduct({
                            ...newProduct,
                            Size: [
                              ...newProduct.Size,
                              {
                                size: newProduct.newSize,
                                stock: parseInt(newProduct.newSizeStock),
                                available: true,
                              },
                            ],
                            newSize: "",
                            newSizeStock: "",
                          });
                        }
                      }}
                      className="px-3 py-2 bg-primary-500 text-white rounded-md hover:bg-primary-600 transition-colors"
                    >
                      Add
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="mt-6 flex justify-end space-x-3">
              <button
                onClick={resetForm}
                className="px-4 py-2 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-md hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={() => {
  console.log("Button clicked, newProduct._id:", newProduct._id);
  console.log("newProduct._id type:", typeof newProduct._id);
  console.log("newProduct._id length:", newProduct._id ? newProduct._id.length : 0);
  if (newProduct._id && newProduct._id.trim()) {
    handleUpdateProduct(newProduct._id);
  } else {
    handleAddProduct();
  }
}}
                disabled={isLoading}
                className="px-4 py-2 bg-primary-600 text-white rounded-md hover:bg-primary-700 transition-colors disabled:bg-primary-400"
              >
                {isLoading
                  ? "Processing..."
                  : newProduct._id
                  ? "Update Product"
                  : "Add Product"}
              </button>
            </div>
          </div>
        )}

        {/* Products Table */}
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
            <thead className="bg-gray-50 dark:bg-gray-800">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Product
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Category
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Price
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
              {filteredProducts.map((product) => (
                <tr key={product._id} className="hover:bg-gray-50 dark:hover:bg-gray-700">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="flex-shrink-0 h-12 w-12">
                        <img
                          className="h-12 w-12 rounded-lg object-cover"
                          src={resolveProductImage(product.images?.[0]) || PRODUCT_IMAGE_PLACEHOLDER}
                          alt={product.title}
                          onError={handleProductImageError}
                        />
                      </div>
                      <div className="ml-4">
                        <div className="text-sm font-medium text-gray-900 dark:text-gray-100">
                          {product.title}
                        </div>
                        <div className="text-sm text-gray-500 dark:text-gray-400">
                          {product.description.substring(0, 50)}...
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-gray-100">
                    {product.category}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-gray-100">
                    {(() => {
                      const { originalPrice, salePrice, hasDiscount } = getProductPricing(product);
                      return hasDiscount ? (
                        <>
                          <span>$ {salePrice}</span>
                          <span className="ml-2 text-gray-500 line-through">$ {originalPrice}</span>
                        </>
                      ) : (
                        <span>$ {originalPrice}</span>
                      );
                    })()}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    <div className="flex space-x-2">
                      <button
                        onClick={() => handleEditProduct(product)}
                        className="text-blue-600 dark:text-blue-400 hover:text-blue-900 dark:hover:text-blue-300"
                      >
                        <Edit className="h-4 w-4" />
                      </button>
                      <button
                        onClick={() => handleDeleteProduct(product._id)}
                        className="text-red-600 dark:text-red-400 hover:text-red-900 dark:hover:text-red-300"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {filteredProducts.length === 0 && !isLoading && (
          <div className="text-center py-8 text-gray-500 dark:text-gray-400">
            No products found.
          </div>
        )}
      </div>
    </div>
  );
};

export default ProductManagement;
