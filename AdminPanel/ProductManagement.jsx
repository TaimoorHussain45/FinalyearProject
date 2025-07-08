import { useState, useEffect } from "react";
import { Plus, Trash2, Search, X } from "react-feather";
import { BASE_URL, Routes } from "../src/constant/api";
import axios from "axios";

const ProductManagement = () => {
  const [isAddingProduct, setIsAddingProduct] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [toasts, setToasts] = useState([]);
  const [refreshTrigger, setRefreshTrigger] = useState(false);
  const [products, setProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  const [newProduct, setNewProduct] = useState({
    title: "",
    price: "",
    discountPrice: "",
    description: "",
    image: null,
  });

  const showToast = (title, description, type = "success") => {
    const id = Date.now();
    setToasts((prev) => [...prev, { id, title, description, type }]);

    setTimeout(() => {
      const toastEl = document.getElementById(`toast-${id}`);
      if (toastEl) {
        toastEl.classList.add("opacity-0");
      }

      setTimeout(() => {
        setToasts((prev) => prev.filter((toast) => toast.id !== id));
      }, 500);
    }, 3000);
  };

  const resetForm = () => {
    if (newProduct.image && typeof newProduct.image !== "string") {
      URL.revokeObjectURL(newProduct.image.preview);
    }

    setNewProduct({
      title: "",
      price: "",
      discountPrice: "",
      description: "",
      image: null,
    });
    setIsAddingProduct(false);
  };

  const fetchProducts = async () => {
    try {
      const token = localStorage.getItem("token");
      const response = await axios.get(BASE_URL + Routes.ADDPRODUCT, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      setProducts(response.data.data);
    } catch (error) {
      console.error("Error fetching products:", error);
      showToast("Error", "Failed to fetch products", "error");
    }
  };

  useEffect(() => {
    fetchProducts();
  }, [refreshTrigger]);

  const handleImageUpload = async (file) => {
    if (!file) return;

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
      // setUploadedImage(response.data);
      // showToast('Success', 'Image uploaded successfully', 'success');
    } catch (error) {
      console.error("Image upload error:", error);
      showToast(
        "Error",
        error.response?.data?.message || "Image upload failed",
        "error"
      );
    } finally {
      setIsLoading(false);
    }
  };

  const handleAddProduct = async () => {
    if (!newProduct.title || !newProduct.price || !newProduct.description) {
      showToast("Error", "Please fill in required fields", "error");
      return;
    }

    const token = localStorage.getItem("token");
    if (!token) {
      showToast("Error", "Authentication token not found", "error");
      return;
    }

    setIsLoading(true);

    try {
      setRefreshTrigger((prev) => !prev);
      resetForm();
      const responseImage = await handleImageUpload(newProduct.image.file);
      console.log("responseImageresponseImage", responseImage);

      const payload = {
        title: newProduct.title,
        price: "32",
        discountPrice: "2",
        description: newProduct.description,
        imagePath: responseImage.imagePath,
        imagePublicId: responseImage.imagePublicId,
      };
      const response = await axios.post(BASE_URL + Routes.ADDPRODUCT, payload, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      setIsLoading(false);

      console.log("responseresponseresponseresponseresponse", response.data);
      // const jsonResponse = await response.data;
      // console.log("jsonResponse", jsonResponse);

      // if (!response.ok) {
      //   showToast(
      //     "Error",
      //     jsonResponse.message || "Failed to add product",
      //     "error"
      //   );
      //   return;
      // }

      // setProducts([...products, jsonResponse.data]);
      // resetForm();

      showToast("Success", "Product added successfully", "success");
    } catch (error) {
      console.error("Add product error:", error);
      showToast("Error", error.message || "Something went wrong", "error");
    } finally {
      setIsLoading(false);
    }
  };

  const handleImageChange = (file) => {
    if (!file) return;
    setNewProduct({
      ...newProduct,
      image: {
        file,
        preview: URL.createObjectURL(file),
      },
    });
  };

  const filteredProducts = products.filter(
    (product) =>
      product.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.description.toLowerCase().includes(searchTerm.toLowerCase())
  );
  const handleDeleteProduct = async (id) => {
    const token = localStorage.getItem("token");

    try {
      const response = await axios.delete(
        `${BASE_URL}products/${id}`, // Changed to match backend route
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (response.status === 200) {
        setProducts(products.filter((p) => p._id !== id));
        showToast("Deleted", "Product deleted successfully", "success");
        setRefreshTrigger((prev) => !prev); // Trigger refresh to update the list
      } else {
        showToast("Error", "Failed to delete product", "error");
      }
    } catch (error) {
      console.error("Delete product error:", error);
      showToast(
        "Error",
        error.response?.data?.message || "Delete failed",
        "error"
      );
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-md max-w-7xl mx-auto my-8">
      {/* Toast notifications */}
      <div className="fixed top-4 right-4 space-y-2 z-50">
        {toasts.map((toast) => (
          <div
            id={`toast-${toast.id}`}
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

      <div className="p-6 border-b flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold">Product Management</h2>
          <p className="text-gray-600">{products.length} products</p>
        </div>
        <button
          onClick={() => setIsAddingProduct(true)}
          className="flex items-center bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md"
        >
          <Plus className="h-4 w-4 mr-2" />
          Add Product
        </button>
      </div>

      <div className="p-6">
        {/* Search bar */}
        <div className="mb-6">
          <div className="relative w-full">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search products..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>

        {/* Add Product Form */}
        {isAddingProduct && (
          <div className="border rounded-lg p-6 mb-6 bg-gray-50">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-semibold">Add New Product</h3>
              <button
                onClick={resetForm}
                className="text-gray-500 hover:text-gray-700"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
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
                  className="w-full border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                />
              </div>

              <div className="space-y-1">
                <label className="block text-sm font-medium text-gray-700">
                  Price ($) *
                </label>
                <input
                  type="number"
                  step="0.01"
                  min="0"
                  value={newProduct.price}
                  onChange={(e) =>
                    setNewProduct({ ...newProduct, price: e.target.value })
                  }
                  className="w-full border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                />
              </div>

              <div className="space-y-1">
                <label className="block text-sm font-medium text-gray-700">
                  Discount Price ($)
                </label>
                <input
                  type="number"
                  step="0.01"
                  min="0"
                  value={newProduct.discountPrice}
                  onChange={(e) =>
                    setNewProduct({
                      ...newProduct,
                      discountPrice: e.target.value,
                    })
                  }
                  className="w-full border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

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
                  className="w-full border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 min-h-[100px]"
                />
              </div>

              <div className="md:col-span-2 space-y-1">
                <label className="block text-sm font-medium text-gray-700">
                  Product Image
                </label>
                <input
                  type="file"
                  onChange={(e) => handleImageChange(e.target.files[0])}
                  className="w-full border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  accept="image/*"
                />
                {newProduct.image?.preview && (
                  <div className="mt-2">
                    <img
                      src={newProduct.image.preview}
                      alt="Preview"
                      className="h-32 object-contain"
                    />
                  </div>
                )}
              </div>
            </div>

            <div className="flex justify-end gap-3 mt-6">
              <button
                onClick={resetForm}
                className="px-4 py-2 border border-gray-300 rounded-md hover:bg-gray-100"
              >
                Cancel
              </button>
              <button
                onClick={handleAddProduct}
                disabled={isLoading}
                className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:bg-blue-400"
              >
                {isLoading ? "Adding..." : "Add Product"}
              </button>
            </div>
          </div>
        )}

        {/* Products Table */}
        <div className="overflow-x-auto rounded-lg border">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Product
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Price
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Image
                </th>
                <th className="px-6 py-3  text-gray-500 ">Description</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredProducts.map((product) => (
                <tr key={product._id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                    {product.title}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    ${product.price.toFixed(2)}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    {console.log(product.image)}
                    <img
                      src={product.image || "https://via.placeholder.com/100"}
                      className="w-10 h-10 object-cover rounded"
                      alt="Product"
                      // onError={(e) => {
                      //   e.target.src = "https://via.placeholder.com/100";
                      // }}
                    />
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    <button
                      onClick={() => handleDeleteProduct(product._id)}
                      className="text-red-600 hover:text-red-900"
                      title="Delete product"
                    >
                      <Trash2 size={16} />
                    </button>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                    {product.description}
                  </td>
                </tr>
              ))}
              {filteredProducts.length === 0 && (
                <tr>
                  <td colSpan="4" className="text-center text-gray-500 py-4">
                    {products.length === 0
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
