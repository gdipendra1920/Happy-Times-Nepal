import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
// Import your actual actions from your slices
 import { fetchProductDetails, updateProduct } from "../../redux/slices/productSlice";

const EditProductPage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { id } = useParams(); 
  const { user } = useSelector((state) => state.auth);
  const { selectedProduct, loading, error } = useSelector((state) => state.products);

  const [productData, setProductData] = useState({
    name: "",
    description: "",
    price: 0,
    countInStock: 0,
    sku: "",
    category: "",
    brand: "",
    sizes: [],
    colors: [],
    images: [],
  });

  const [uploading, setUploading] = useState(false);

  // 1. Fetch details when page loads
  useEffect(() => {
    if (id) {
      dispatch(fetchProductDetails(id));
    }
  }, [dispatch, id]);

  // 2. Sync Redux data to the local Form state
  useEffect(() => {
    if (selectedProduct) {
      setProductData({
        ...selectedProduct,
        sizes: selectedProduct.sizes || [],
        colors: selectedProduct.colors || [],
        images: selectedProduct.images || [],
      });
    }
  }, [selectedProduct]);

  /* ---------------- HANDLERS ---------------- */

  const handleChange = (e) => {
    const { name, value } = e.target;
    setProductData((prev) => ({ ...prev, [name]: value }));
  };

 const handleImageUpload = async (e) => {
  const file = e.target.files[0];
  if (!file) return;

  // Get the token from Redux state (make sure 'auth' is the name of your slice)
  const token = user?.token || localStorage.getItem("userToken");

  const formData = new FormData();
  formData.append("image", file);

  try {
    setUploading(true);
    const { data } = await axios.post(
      `${import.meta.env.VITE_BACKEND_URL}/api/upload`,
      formData,
      {
        headers: { 
          "Content-Type": "multipart/form-data",
          // ADD THIS LINE:
          Authorization: `Bearer ${token}` 
        },
      }
    );

    setProductData((prev) => ({
      ...prev,
      images: [...prev.images, { url: data.url, altText: prev.name }],
    }));
    setUploading(false);
  } catch (err) {
    console.error("Upload failed:", err);
    setUploading(false);
    alert("Image upload failed. Please ensure you are logged in as an admin.");
  }
};

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      // Use unwrap() if you are using Redux Toolkit to wait for the result
      await dispatch(updateProduct({ id, productData })).unwrap();
      navigate("/admin/products");
    } catch (err) {
      console.error("Failed to update product:", err);
    }
  };

  if (loading) return <div className="text-center py-20 font-bold">Loading product details...</div>;
  if (error) return <div className="text-center py-20 text-red-500">Error: {error}</div>;

  return (
    <div className="max-w-4xl mx-auto p-8 bg-white shadow-xl rounded-xl border border-gray-100 my-10">
      <h2 className="text-3xl font-black mb-8 text-gray-800 tracking-tight">Edit Product</h2>
      
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Basic Info */}
        <div className="grid grid-cols-1 gap-6">
          <div>
            <label className="block text-sm font-bold text-gray-700 uppercase mb-2">Product Name</label>
            <input
              type="text"
              name="name"
              value={productData.name}
              onChange={handleChange}
              className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none transition"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-bold text-gray-700 uppercase mb-2">Description</label>
            <textarea
              name="description"
              rows="4"
              value={productData.description}
              onChange={handleChange}
              className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none transition"
              required
            />
          </div>
        </div>

        {/* Inventory Info */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div>
            <label className="block text-sm font-bold text-gray-700 uppercase mb-2">Price ($)</label>
            <input
              type="number"
              name="price"
              value={productData.price}
              onChange={handleChange}
              className="w-full p-3 border rounded-lg"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-bold text-gray-700 uppercase mb-2">Stock Count</label>
            <input
              type="number"
              name="countInStock"
              value={productData.countInStock}
              onChange={handleChange}
              className="w-full p-3 border rounded-lg"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-bold text-gray-700 uppercase mb-2">SKU</label>
            <input
              type="text"
              name="sku"
              value={productData.sku}
              onChange={handleChange}
              className="w-full p-3 border rounded-lg"
              required
            />
          </div>
        </div>

        {/* Variations */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-bold text-gray-700 uppercase mb-2">Sizes (S, M, L...)</label>
            <input
              type="text"
              placeholder="e.g. Small, Medium, Large"
              value={productData.sizes.join(", ")}
              onChange={(e) => setProductData({ ...productData, sizes: e.target.value.split(",").map(s => s.trim()) })}
              className="w-full p-3 border rounded-lg"
            />
          </div>
          <div>
            <label className="block text-sm font-bold text-gray-700 uppercase mb-2">Colors (Red, Blue...)</label>
            <input
              type="text"
              placeholder="e.g. Red, Blue, Green"
              value={productData.colors.join(", ")}
              onChange={(e) => setProductData({ ...productData, colors: e.target.value.split(",").map(c => c.trim()) })}
              className="w-full p-3 border rounded-lg"
            />
          </div>
        </div>

        {/* Media */}
        <div className="p-6 bg-gray-50 rounded-xl border-2 border-dashed border-gray-200">
          <label className="block text-sm font-bold text-gray-700 uppercase mb-4">Product Gallery</label>
          <input 
            type="file" 
            onChange={handleImageUpload} 
            disabled={uploading}
            className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
          />

          {uploading && <p className="mt-2 text-blue-600 animate-pulse font-medium">Uploading image...</p>}

          <div className="flex flex-wrap gap-4 mt-6">
            {productData.images.map((image, index) => (
              <div key={index} className="relative group">
                <img
                  src={image.url}
                  alt="Preview"
                  className="w-24 h-24 object-cover rounded-lg shadow-md border-2 border-white"
                />
                <button
                  type="button"
                  onClick={() => setProductData(prev => ({ ...prev, images: prev.images.filter((_, i) => i !== index) }))}
                  className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-6 h-6 flex items-center justify-center opacity-0 group-hover:opacity-100 transition shadow-lg"
                >
                  ×
                </button>
              </div>
            ))}
          </div>
        </div>

        <button
          type="submit"
          className="w-full bg-black text-white py-4 rounded-xl font-black text-lg hover:bg-gray-800 transition-all shadow-xl active:scale-95"
        >
          SAVE CHANGES
        </button>
      </form>
    </div>
  );
};

export default EditProductPage;