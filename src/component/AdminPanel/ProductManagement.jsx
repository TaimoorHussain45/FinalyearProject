import { useState } from "react";
import { Plus, Edit, Trash2, Search, Save, X } from "react-feather";

export const ProductManagement = () => {
  const [isAddingProduct, setIsAddingProduct] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [toasts, setToasts] = useState([]);

  const initialProducts = [
    {
      id: 1,
      name: "iPhone 15 Pro",
      price: 999,
      originalPrice: 1099,
      images: [
        "https://images.unsplash.com/photo-1697898706716-3fd0a50f4d0f",
        "https://via.placeholder.com/100x100",
        "https://via.placeholder.com/100x100",
      ],
      image: "https://images.unsplash.com/photo-1697898706716-3fd0a50f4d0f",
      rating: 4.8,
      reviews: 124,
      category: "Smartphones",
      description: "Latest iPhone with A17 Pro chip",
      inStock: true,
      discount: 9,
    },
  ];

  const [products, setProducts] = useState(initialProducts);

  const [newProduct, setNewProduct] = useState({
    name: "",
    price: "",
    discount: "",
    category: "",
    description: "",
    images: ["", "", ""], // New: 3 images
  });

  const [editData, setEditData] = useState({});

  const showToast = (title, description, type = "success") => {
    const id = Date.now();
    const newToast = { id, title, description, type };
    setToasts((prev) => [...prev, newToast]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((toast) => toast.id !== id));
    }, 3000);
  };

  const handleAddProduct = () => {
    if (!newProduct.name || !newProduct.price || !newProduct.category) {
      showToast("Error", "Please fill in Name, Price, and Category.", "error");
      return;
    }

    const price = parseFloat(newProduct.price);
    const originalPrice = newProduct.originalPrice
      ? parseFloat(newProduct.originalPrice)
      : price * 1.2;

    const discount = newProduct.originalPrice
      ? Math.round(((originalPrice - price) / originalPrice) * 100)
      : Math.round(((price * 1.2 - price) / (price * 1.2)) * 100);

    const product = {
      id: Date.now(),
      name: newProduct.name,
      price,
      originalPrice,
      images: newProduct.images,
      image: newProduct.images[0] || "https://via.placeholder.com/100",
      rating: 4.0,
      reviews: 0,
      category: newProduct.category,
      description: newProduct.description || `New ${newProduct.name} product`,
      inStock: true,
      discount,
    };

    setProducts([...products, product]);
    resetForm();
    showToast("Success", `${product.name} added successfully.`);
  };

  const resetForm = () => {
    setNewProduct({
      name: "",
      originalPrice: "",
      discountPrice: "",
      category: "",
      description: "",
      images: ["", "", "", ""],
    });
    setIsAddingProduct(false);
  };

  const handleDeleteProduct = (id) => {
    const productToDelete = products.find((p) => p.id === id);
    setProducts(products.filter((p) => p.id !== id));
    showToast("Deleted", `${productToDelete.name} removed.`);
  };

  const handleEditProduct = (id) => {
    if (editingProduct === id) {
      const updatedProducts = products.map((product) =>
        product.id === id ? { ...product, ...editData } : product
      );
      setProducts(updatedProducts);
      cancelEdit();
      showToast("Updated", "Product changes saved.");
    } else {
      const product = products.find((p) => p.id === id);
      if (product) {
        setEditData({ ...product });
        setEditingProduct(id);
      }
    }
  };

  const cancelEdit = () => {
    setEditingProduct(null);
    setEditData({});
  };

  const filteredProducts = products.filter(
    (product) =>
      product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="bg-white rounded-lg shadow-md max-w-7xl mx-auto my-8">
      {/* Toast */}
      <div className="fixed top-4 right-4 space-y-2 z-50">
        {toasts.map((toast) => (
          <div
            key={toast.id}
            className={`p-4 rounded-md shadow-lg ${
              toast.type === "success"
                ? "bg-green-100 text-green-800"
                : "bg-red-100 text-red-800"
            }`}
          >
            <h3 className="font-bold">{toast.title}</h3>
            <p>{toast.description}</p>
          </div>
        ))}
      </div>

      {/* Header */}
      <div className="p-6 border-b flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold">Product Management</h2>
          <p className="text-gray-600">{products.length} products</p>
        </div>
        <div className="flex gap-3 w-full sm:w-auto">
          <button
            onClick={() => setIsAddingProduct(true)}
            className="flex items-center bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md"
          >
            <Plus className="h-4 w-4 mr-2" />
            Add Product
          </button>
        </div>
      </div>

      <div className="p-6">
        {/* Search */}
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
              {/* Fields */}
              {["name", "category", "price", "originalPrice"].map(
                (field, i) => (
                  <div key={i} className="space-y-1">
                    <label className="block text-sm font-medium text-gray-700">
                      {field === "name"
                        ? "Product Name *"
                        : field === "category"
                          ? "Category *"
                          : field === "price"
                            ? "Price ($) *"
                            : "Discount ($)"}
                    </label>
                    <input
                      type={field.includes("Price") ? "number" : "text"}
                      step="0.01"
                      value={newProduct[field]}
                      onChange={(e) =>
                        setNewProduct({
                          ...newProduct,
                          [field]: e.target.value,
                        })
                      }
                      className="w-full border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                )
              )}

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
                  className="w-full border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 min-h-[100px]"
                />
              </div>

              {/* Image URLs */}
              <div className="md:col-span-2 space-y-1">
                <label className="block text-sm font-medium text-gray-700">
                  Product Images (3 URLs)
                </label>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-2">
                  {newProduct.images.map((img, index) => (
                    <input
                      key={index}
                      type="text"
                      placeholder={`Image URL ${index + 1}`}
                      value={img}
                      onChange={(e) => {
                        const updatedImages = [...newProduct.images];
                        updatedImages[index] = e.target.value;
                        setNewProduct({
                          ...newProduct,
                          images: updatedImages,
                        });
                      }}
                      className="w-full border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  ))}
                </div>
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
                className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
              >
                Add Product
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
                  Category
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Images
                </th>
                <th className="px-6 py-3">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredProducts.map((product) => (
                <tr key={product.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                    {product.name}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    ${product.price.toFixed(2)}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">
                    {product.category}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex space-x-2">
                      {product.images?.map((img, i) => (
                        <img
                          key={i}
                          src={img}
                          className="w-10 h-10 object-cover rounded"
                          alt={`img-${i}`}
                        />
                      ))}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    <button
                      onClick={() => handleDeleteProduct(product.id)}
                      className="text-red-600 hover:text-red-900"
                    >
                      <Trash2 size={16} />
                    </button>
                  </td>
                </tr>
              ))}
              {filteredProducts.length === 0 && (
                <tr>
                  <td colSpan="5" className="text-center text-gray-500 py-4">
                    No matching products found.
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
