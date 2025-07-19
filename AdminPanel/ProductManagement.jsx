import { useState, useEffect } from "react";
import { Plus, Trash2, Search, X, Edit } from "react-feather";
import { BASE_URL, IMAGE_BASE_URL, Routes } from "../src/constant/api";
import axios from "axios";

const ProductManagement = () => {
  const [isAddingProduct, setIsAddingProduct] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [toasts, setToasts] = useState([]);
  const [refreshTrigger, setRefreshTrigger] = useState(false);
  const [products, setProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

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
    image: null,
    _id: null,
  };

  const [newProduct, setNewProduct] = useState(initialProductState);

  const showToast = (title, description, type = "success") => {
    const id = Date.now();
    setToasts((prev) => [...prev, { id, title, description, type }]);

    setTimeout(() => {
      setToasts((prev) => prev.filter((toast) => toast.id !== id));
    }, 3000);
  };

  const resetForm = () => {
    if (newProduct.image && typeof newProduct.image !== "string") {
      URL.revokeObjectURL(newProduct.image.preview);
    }
    setNewProduct(initialProductState);
    setIsAddingProduct(false);
  };

  const fetchProducts = async () => {
    setIsLoading(true);
    try {
      const token = localStorage.getItem("token");
      const response = await axios.get(BASE_URL + Routes.ADDPRODUCT, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      setProducts(response.data.data || []);
    } catch (error) {
      console.error("Error fetching products:", error);
      showToast("Error", "Failed to fetch products", "error");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, [refreshTrigger]);

  const handleImageUpload = async (file) => {
    if (!file) return null;

    setIsLoading(true);
    try {
      const formData = new FormData();
      formData.append("image", file);

      const response = await axios.post(
        `${BASE_URL}products/upload-image`,
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );
      return response.data;
    } catch (error) {
      console.error("Image upload error:", error);
      showToast(
        "Error",
        error.response?.data?.message || "Image upload failed",
        "error"
      );
      return null;
    } finally {
      setIsLoading(false);
    }
  };

  const validateProduct = () => {
    if (!newProduct.title || !newProduct.price || !newProduct.category) {
      showToast("Error", "Please fill in all required fields", "error");
      return false;
    }
    if (isNaN(newProduct.price)) {
      showToast("Error", "Price must be a number", "error");
      return false;
    }
    if (newProduct.discountPrice && isNaN(newProduct.discountPrice)) {
      showToast("Error", "Discount price must be a number", "error");
      return false;
    }
    return true;
  };

  const handleAddProduct = async () => {
    if (!validateProduct()) return;

    const token = localStorage.getItem("token");
    if (!token) {
      showToast("Error", "Authentication token not found", "error");
      return;
    }

    setIsLoading(true);

    try {
      let imageData = null;
      if (newProduct.image?.file) {
        imageData = await handleImageUpload(newProduct.image.file);
        if (!imageData) return;
      }
      console.log(imageData);

      // Prepare colors array according to schema
      const colorsArray = newProduct.Colors.map((color) => ({
        name: color,
        hexCode: "#000000", // Default hex code, you might want to make this configurable
        available: true,
      }));

      // Prepare sizes array according to schema
      const sizesArray = newProduct.Size.map((size) => ({
        size: size,
        available: true,
        stock: 10, // Default stock, you might want to make this configurable
      }));

      const payload = {
        title: newProduct.title,
        price: parseFloat(newProduct.price),
        discountPrice: newProduct.discountPrice
          ? parseFloat(newProduct.discountPrice)
          : undefined,
        description: newProduct.description,
        category: newProduct.category,
        colors: colorsArray,
        sizes: sizesArray,
        tags: [], // Add tags if needed
        isFeatured: false,
        imagePath: imageData.imagePath,
        imagePublicId: imageData.imagePublicId,
      };

      const response = await axios.post(BASE_URL + Routes.ADDPRODUCT, payload, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      showToast("Success", "Product added successfully", "success");
      resetForm();
      setRefreshTrigger((prev) => !prev);
    } catch (error) {
      console.error("Add product error:", error);
      showToast(
        "Error",
        error.response?.data?.message || "Failed to add product",
        "error"
      );
    } finally {
      setIsLoading(false);
    }
  };

  const handleUpdateProduct = async (id) => {
    if (!validateProduct()) return;

    const token = localStorage.getItem("token");
    if (!token) {
      showToast("Error", "Authentication token not found", "error");
      return;
    }

    setIsLoading(true);
    try {
      let imageData = null;
      if (newProduct.image?.file) {
        imageData = await handleImageUpload(newProduct.image.file);
        if (!imageData) return;
      }
      const colorsArray = newProduct.Colors.map((color) => ({
        name: color,
        hexCode: "#000000", // Default hex code, you might want to make this configurable
        available: true,
      }));

      // Prepare sizes array according to schema
      const sizesArray = newProduct.Size.map((size) => ({
        size: size,
        available: true,
        stock: 10, // Default stock, you might want to make this configurable
      }));
      const payload = {
        title: newProduct.title,
        price: parseFloat(newProduct.price),
        discountPrice: newProduct.discountPrice
          ? parseFloat(newProduct.discountPrice)
          : null,
        description: newProduct.description,
        category: newProduct.category,
        colors: colorsArray,
        sizes: sizesArray,
        tags: [], // Add tags if needed
        ...(imageData && {
          imagePath: imageData.imagePath,
          imagePublicId: imageData.imagePublicId,
        }),
      };

      const response = await axios.put(
        `${BASE_URL}${Routes.UPDATEPRODUCT}${id}`,
        payload,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      showToast("Updated", "Product updated successfully", "success");
      resetForm();
      setRefreshTrigger((prev) => !prev);
    } catch (error) {
      console.error("Update product error:", error);
      showToast(
        "Error",
        error.response?.data?.message || "Update failed",
        "error"
      );
    } finally {
      setIsLoading(false);
    }
  };

  const handleDeleteProduct = async (id) => {
    if (!window.confirm("Are you sure you want to delete this product?"))
      return;

    const token = localStorage.getItem("token");
    if (!token) {
      showToast("Error", "Authentication token not found", "error");
      return;
    }

    setIsLoading(true);
    try {
      const response = await axios.delete(`${BASE_URL}products/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (response.status === 200) {
        showToast("Deleted", "Product deleted successfully", "success");
        setRefreshTrigger((prev) => !prev);
      }
    } catch (error) {
      console.error("Delete product error:", error);
      showToast(
        "Error",
        error.response?.data?.message || "Delete failed",
        "error"
      );
    } finally {
      setIsLoading(false);
    }
  };

  const handleEditProduct = (product) => {
    setIsAddingProduct(true);
    setNewProduct({
      ...initialProductState,
      title: product.title,
      price: product.price,
      discountPrice: product.discountPrice || "",
      description: product.description,
      category: product.category || "",
      Colors: product.Colors || [],
      Size: product.Size || [],
      image: product.image
        ? typeof product.image === "string"
          ? { preview: product.image }
          : product.image
        : null,
      _id: product._id,
    });
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    if (newProduct.image && typeof newProduct.image !== "string") {
      URL.revokeObjectURL(newProduct.image.preview);
    }

    setNewProduct({
      ...newProduct,
      image: {
        file,
        preview: URL.createObjectURL(file),
      },
    });
  };

  const filteredProducts = products.filter((product) => {
    const searchLower = searchTerm.toLowerCase();
    return (
      product.title.toLowerCase().includes(searchLower) ||
      product.description?.toLowerCase().includes(searchLower) ||
      product.category?.toLowerCase().includes(searchLower)
    );
  });

  return (
    <div className="bg-white rounded-lg shadow-md max-w-7xl mx-auto my-8">
      {/* Toast notifications */}
      <div className="fixed top-4 right-4 space-y-2 z-50">
        {toasts.map((toast) => (
          <div
            key={toast.id}
            className={`p-4 rounded-md shadow-lg border-l-4 transition-opacity duration-500 ${
              toast.type === "success"
                ? "bg-green-50 border-green-500 text-green-700"
                : "bg-red-50 border-red-500 text-red-700"
            }`}
          >
            <h3 className="font-semibold">{toast.title}</h3>
            <p className="text-sm">{toast.description}</p>
          </div>
        ))}
      </div>

      {/* Header */}
      <div className="p-6 border-b flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold">Product Management</h2>
          <p className="text-gray-600">
            {products.length} product{products.length !== 1 ? "s" : ""}
          </p>
        </div>
        <button
          onClick={() => setIsAddingProduct(true)}
          className="flex items-center bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md transition-colors"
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
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search products..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              disabled={isLoading}
            />
          </div>
        </div>

        {/* Add/Edit Form */}
        {isAddingProduct && (
          <div className="border rounded-lg p-6 mb-6 bg-gray-50">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-semibold">
                {newProduct._id ? "Edit Product" : "Add New Product"}
              </h3>
              <button
                onClick={resetForm}
                className="text-gray-500 hover:text-gray-700"
                disabled={isLoading}
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Title */}
              <div className="space-y-1">
                <label className="block text-sm font-medium text-gray-700">
                  Product Title *
                </label>
                <input
                  type="text"
                  value={newProduct.title}
                  onChange={(e) =>
                    setNewProduct({ ...newProduct, title: e.target.value })
                  }
                  className="w-full border rounded-md px-3 py-2 focus:ring-blue-500 focus:border-blue-500"
                  disabled={isLoading}
                />
              </div>

              {/* Category */}
              <div className="space-y-1">
                <label className="block text-sm font-medium text-gray-700">
                  Category *
                </label>
                <select
                  value={newProduct.category}
                  onChange={(e) =>
                    setNewProduct({ ...newProduct, category: e.target.value })
                  }
                  className="w-full border rounded-md px-3 py-2 focus:ring-blue-500 focus:border-blue-500"
                  disabled={isLoading}
                >
                  <option value="">Select Category</option>
                  {categories.map((category) => (
                    <option key={category} value={category}>
                      {category.charAt(0).toUpperCase() + category.slice(1)}
                    </option>
                  ))}
                </select>
              </div>

              {/* Price */}
              <div className="space-y-1">
                <label className="block text-sm font-medium text-gray-700">
                  Price ($) *
                </label>
                <input
                  type="number"
                  min="0"
                  step="0.01"
                  value={newProduct.price}
                  onChange={(e) =>
                    setNewProduct({ ...newProduct, price: e.target.value })
                  }
                  className="w-full border rounded-md px-3 py-2 focus:ring-blue-500 focus:border-blue-500"
                  disabled={isLoading}
                />
              </div>

              {/* Discount Price */}
              <div className="space-y-1">
                <label className="block text-sm font-medium text-gray-700">
                  Discount Price ($)
                </label>
                <input
                  type="number"
                  min="0"
                  step="0.01"
                  value={newProduct.discountPrice}
                  onChange={(e) =>
                    setNewProduct({
                      ...newProduct,
                      discountPrice: e.target.value,
                    })
                  }
                  className="w-full border rounded-md px-3 py-2 focus:ring-blue-500 focus:border-blue-500"
                  disabled={isLoading}
                />
              </div>

              {/* Description */}
              <div className="md:col-span-2 space-y-1">
                <label className="block text-sm font-medium text-gray-700">
                  Description
                </label>
                <textarea
                  value={newProduct.description}
                  onChange={(e) =>
                    setNewProduct({
                      ...newProduct,
                      description: e.target.value,
                    })
                  }
                  className="w-full border rounded-md px-3 py-2 min-h-[100px] focus:ring-blue-500 focus:border-blue-500"
                  disabled={isLoading}
                />
              </div>

              {/* Colors */}
              <div className="space-y-1">
                <label className="block text-sm font-medium text-gray-700">
                  Colors
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    placeholder="Add color"
                    value={newProduct.newColor}
                    onChange={(e) =>
                      setNewProduct({ ...newProduct, newColor: e.target.value })
                    }
                    className="flex-1 border rounded-md px-3 py-2 focus:ring-blue-500 focus:border-blue-500"
                    disabled={isLoading}
                  />
                  <button
                    type="button"
                    onClick={() => {
                      if (
                        newProduct.newColor &&
                        !newProduct.Colors.includes(newProduct.newColor)
                      ) {
                        setNewProduct({
                          ...newProduct,
                          Colors: [...newProduct.Colors, newProduct.newColor],
                          newColor: "",
                        });
                      }
                    }}
                    className="px-3 py-2 bg-green-500 text-white rounded-md hover:bg-green-600 transition-colors"
                    disabled={isLoading}
                  >
                    Add
                  </button>
                </div>
                <div className="flex flex-wrap gap-2 mt-2">
                  {newProduct.Colors.map((color, index) => (
                    <span
                      key={index}
                      className="px-2 py-1 bg-gray-200 rounded-full text-sm flex items-center gap-1"
                    >
                      {color}
                      <button
                        onClick={() =>
                          setNewProduct({
                            ...newProduct,
                            Colors: newProduct.Colors.filter(
                              (c) => c !== color
                            ),
                          })
                        }
                        className="text-gray-500 hover:text-gray-700"
                        disabled={isLoading}
                      >
                        <X size={12} />
                      </button>
                    </span>
                  ))}
                </div>
              </div>

              {/* Sizes */}
              <div className="space-y-1">
                <label className="block text-sm font-medium text-gray-700">
                  Sizes
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    placeholder="Add size"
                    value={newProduct.newSize}
                    onChange={(e) =>
                      setNewProduct({ ...newProduct, newSize: e.target.value })
                    }
                    className="flex-1 border rounded-md px-3 py-2 focus:ring-blue-500 focus:border-blue-500"
                    disabled={isLoading}
                  />
                  <button
                    type="button"
                    onClick={() => {
                      if (
                        newProduct.newSize &&
                        !newProduct.Size.includes(newProduct.newSize)
                      ) {
                        setNewProduct({
                          ...newProduct,
                          Size: [...newProduct.Size, newProduct.newSize],
                          newSize: "",
                        });
                      }
                    }}
                    className="px-3 py-2 bg-purple-500 text-white rounded-md hover:bg-purple-600 transition-colors"
                    disabled={isLoading}
                  >
                    Add
                  </button>
                </div>
                <div className="flex flex-wrap gap-2 mt-2">
                  {newProduct.Size.map((size, index) => (
                    <span
                      key={index}
                      className="px-2 py-1 bg-gray-200 rounded-full text-sm flex items-center gap-1"
                    >
                      {size}
                      <button
                        onClick={() =>
                          setNewProduct({
                            ...newProduct,
                            Size: newProduct.Size.filter((s) => s !== size),
                          })
                        }
                        className="text-gray-500 hover:text-gray-700"
                        disabled={isLoading}
                      >
                        <X size={12} />
                      </button>
                    </span>
                  ))}
                </div>
              </div>

              {/* Image Upload */}
              <div className="md:col-span-2 space-y-1">
                <label className="block text-sm font-medium text-gray-700">
                  Product Image
                </label>
                <input
                  type="file"
                  onChange={handleImageChange}
                  className="w-full"
                  accept="image/*"
                  disabled={isLoading}
                />
                {newProduct.image?.preview && (
                  <div className="mt-2">
                    <img
                      src={newProduct.image.preview}
                      alt="Preview"
                      className="h-32 object-contain rounded"
                    />
                  </div>
                )}
              </div>
            </div>

            {/* Submit Buttons */}
            <div className="flex justify-end gap-3 mt-6">
              <button
                onClick={resetForm}
                className="px-4 py-2 border border-gray-300 rounded-md hover:bg-gray-100 transition-colors"
                disabled={isLoading}
              >
                Cancel
              </button>
              <button
                onClick={
                  newProduct._id
                    ? () => handleUpdateProduct(newProduct._id)
                    : handleAddProduct
                }
                disabled={isLoading}
                className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:bg-blue-400 transition-colors"
              >
                {isLoading
                  ? newProduct._id
                    ? "Updating..."
                    : "Adding..."
                  : newProduct._id
                    ? "Update Product"
                    : "Add Product"}
              </button>
            </div>
          </div>
        )}

        {/* Product Table */}
        <div className="overflow-x-auto rounded-lg border">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Product
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Category
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Price
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Colors
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Sizes
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Image
                </th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredProducts.length > 0 ? (
                filteredProducts.map((product) => (
                  <tr key={product._id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="font-medium">{product.title}</div>
                      <div className="text-sm text-gray-500 line-clamp-2">
                        {product.description}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap capitalize">
                      {product.category}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="font-medium">${product.price}</div>
                      {product.discountPrice && (
                        <div className="text-xs text-red-500 line-through">
                          ${product.discountPrice}
                        </div>
                      )}
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex flex-wrap gap-1 max-w-xs">
                        {product.Colors?.map((color, index) => (
                          <span
                            key={index}
                            className="px-2 py-1 bg-gray-100 rounded-full text-xs"
                          >
                            {color}
                          </span>
                        ))}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex flex-wrap gap-1 max-w-xs">
                        {product.Size?.map((size, index) => (
                          <span
                            key={index}
                            className="px-2 py-1 bg-gray-100 rounded-full text-xs"
                          >
                            {size}
                          </span>
                        ))}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      {product.imagePublicId ? (
                        <img
                          src={`${IMAGE_BASE_URL}uploads/${product.imagePublicId}`}
                          className="w-12 h-12 object-cover rounded"
                          alt={product.title}
                        />
                      ) : (
                        <div className="w-12 h-12 bg-gray-200 rounded flex items-center justify-center text-gray-400">
                          No Image
                        </div>
                      )}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-right">
                      <div className="flex justify-end gap-3">
                        <button
                          onClick={() => handleEditProduct(product)}
                          className="text-blue-600 hover:text-blue-900"
                          disabled={isLoading}
                        >
                          <Edit size={16} />
                        </button>
                        <button
                          onClick={() => handleDeleteProduct(product._id)}
                          className="text-red-600 hover:text-red-900"
                          disabled={isLoading}
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan="7"
                    className="px-6 py-4 text-center text-gray-500"
                  >
                    {isLoading
                      ? "Loading products..."
                      : products.length === 0
                        ? "No products yet. Add your first product!"
                        : "No matching products found."}
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default ProductManagement;
