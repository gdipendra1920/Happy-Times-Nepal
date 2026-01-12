import React, { useEffect, useState, useRef } from "react";
import { FaFilter } from "react-icons/fa";
import FilterSideBar from "./FilterSideBar";
import SortOption from "./SortOption";
import ProductGrid from "../components/Products/ProductGrid";
import { useParams, useSearchParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { fetchProductsByFilters } from "../redux/slices/productSlice";



/**
 * Collectionpage Component
 * ------------------------
 * Displays all products with filter sidebar and sorting options.
 * Sidebar is toggleable on mobile and always visible on desktop.
 */
const Collectionpage = () => {
  // Fixed: Use curly braces for destructuring, not ampersands
  const { collection } = useParams();
  const [searchParams] = useSearchParams(); // Fixed: Added missing closing parenthesis
  const dispatch = useDispatch();

  // Fixed: Corrected destructuring syntax
  const { products, loading, error } = useSelector((state) => state.products);

  // Converts URL search parameters into a plain JavaScript object
  const queryParams = Object.fromEntries([...searchParams]);

  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const sidebarRef = useRef(null);

 useEffect(() => {
  const queryParams = Object.fromEntries([...searchParams]);
  
  // Combine collection from URL path with search params from Sidebar
  const finalFilters = {
    collection,
    ...queryParams
  };

  dispatch(fetchProductsByFilters(finalFilters));
}, [dispatch, collection, searchParams.toString()]); // 3. Use searchParams.toString() to prevent loop
  /* ---------------- Sidebar Toggle ---------------- */
  const toggleSidebar = () => {
    setIsSidebarOpen((prev) => !prev);
  };

  /* ---------------- Close Sidebar on Outside Click ---------------- */
  const handleClickOutside = (e) => {
    if (sidebarRef.current && !sidebarRef.current.contains(e.target)) {
      setIsSidebarOpen(false);
    }
  };

  useEffect(() => {
    document.addEventListener("mousedown", handleClickOutside);

    // Cleanup
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <div className="flex flex-col lg:flex-row relative">
      {/* Mobile Filter Button */}
      <button
        onClick={toggleSidebar}
        className="lg:hidden border p-2 flex justify-center items-center m-4"
      >
        <FaFilter className="mr-2" />
        Filters
      </button>

      {/* Filter Sidebar */}
      <div
        ref={sidebarRef}
        className={`fixed inset-y-0 left-0 z-50 w-64 bg-white overflow-y-auto transform transition-transform duration-300
          ${isSidebarOpen ? "translate-x-0" : "-translate-x-full"}
          lg:static lg:translate-x-0`}
      >
        <FilterSideBar />
      </div>

      {/* Main Content */}
      <div className="flex-grow p-4">
        <h2 className="text-2xl uppercase mb-4">All Collection</h2>

        {/* Sort Options */}
        <SortOption />

        {/* Product Grid */}
        <ProductGrid products={products} loading={loading} error={error} />
      </div>
    </div>
  );
};

export default Collectionpage;
