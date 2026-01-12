import React, { useEffect } from "react"; // Added useEffect import
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux"; // Added missing Redux imports
import { deleteProduct, fetchAdminProducts } from "../../redux/slices/adminProductSlice"; // Added fetch import

const ProductManagement = () => {
  const dispatch = useDispatch();

  // Access the adminProducts slice from the Redux state
  // Added "|| {}" and default "[]" to prevent crashes if the state is empty
  const { products = [], loading, error } = useSelector(
    (state) => state.adminProducts || {}
  );

  useEffect(() => {
    dispatch(fetchAdminProducts());
  }, [dispatch]);

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this product?")) {
      dispatch(deleteProduct(id));
    } // Fixed: Added missing closing brace here
  };

  if (loading) return (
    <div className="flex justify-center items-center h-screen">
      <div className="flex flex-col items-center gap-4">
        <div className="w-12 h-12 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin"></div>
        <p className="text-lg font-semibold text-gray-600">Loading inventory...</p>
      </div>
    </div>
  );

  if (error) return (
    <div className="max-w-7xl mx-auto p-6">
      <p className="bg-red-50 text-red-500 p-4 rounded-lg border border-red-100">Error: {error}</p>
    </div>
  );

  return (
    <div className="max-w-7xl mx-auto p-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-gray-800">Product Management</h2>
        <Link
          to="/admin/products/create"
          className="bg-black text-white px-5 py-2 rounded-lg font-bold hover:bg-gray-800 transition shadow-md"
        >
          + Add New Toy
        </Link>
      </div>

      <div className="bg-white overflow-hidden shadow-sm border border-gray-200 sm:rounded-xl">
        <div className="overflow-x-auto">
          <table className="min-w-full text-left">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="py-4 px-6 text-xs font-bold text-gray-500 uppercase tracking-wider">Product Name</th>
                <th className="py-4 px-6 text-xs font-bold text-gray-500 uppercase tracking-wider">Price</th>
                <th className="py-4 px-6 text-xs font-bold text-gray-500 uppercase tracking-wider">SKU</th>
                <th className="py-4 px-6 text-xs font-bold text-gray-500 uppercase tracking-wider text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {products.length > 0 ? (
                products.map((product) => (
                  <tr
                    key={product._id}
                    className="hover:bg-gray-50 transition-colors"
                  >
                    <td className="py-4 px-6 font-medium text-gray-900">
                      {product.name}
                    </td>
                    <td className="py-4 px-6 font-semibold text-gray-700">
                      ${product.price?.toLocaleString()}
                    </td>
                    <td className="py-4 px-6 text-sm text-gray-500 font-mono">
                      {product.sku || "N/A"}
                    </td>
                    <td className="py-4 px-6 text-right space-x-3">
                      <Link
                        to={`/admin/products/${product._id}/edit`}
                        className="inline-block bg-blue-50 text-blue-600 px-3 py-1.5 rounded-md font-bold text-xs hover:bg-blue-100 transition-colors"
                      >
                        Edit
                      </Link>
                      <button
                        onClick={() => handleDelete(product._id)}
                        className="bg-red-50 text-red-600 px-3 py-1.5 rounded-md font-bold text-xs hover:bg-red-100 transition-colors"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={4} className="p-12 text-center text-gray-400 font-medium">
                    No toys found in the shop database.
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