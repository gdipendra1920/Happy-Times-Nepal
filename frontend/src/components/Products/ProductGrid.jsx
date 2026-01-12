import React from "react";
import { Link } from "react-router-dom";

/**
 * ProductGrid Component
 * ---------------------
 * Renders a responsive grid of product cards.
 * Each product links to its individual product details page.
 *
 * @param {Array} products - Array of product objects
 */
const ProductGrid = ({ products, loading, error }) => {
  if (loading){
    return <p>Loading....</p>
  }
  if (error){
    return <p>Error :{error}</p>
  }
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
      {products.map((product, index) => (
        <Link
          key={product._id || index}
          to={`/products/${product._id}`}
          className="block"
        >
          <div className="bg-white p-4 rounded-lg shadow hover:shadow-md transition">
            {/* Product Image Container */}
            <div className="w-full h-96 mb-4 overflow-hidden rounded-lg">
              <img
                src={product.images?.[0]?.url}
                alt={product.images?.[0]?.altText || product.name}
                className="w-full h-full object-cover"
              />
            </div>

            {/* Product Name */}
            <h3 className="text-sm mb-2 font-semibold text-gray-800">
              {product.name}
            </h3>

            {/* Product Price */}
            {product.price && (
              <p className="text-gray-600 mt-1 tracking-tighter font-medium">${product.price}</p>
            )}
          </div>
        </Link>
      ))}
    </div>
  );
};

export default ProductGrid;

