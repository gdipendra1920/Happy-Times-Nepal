import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import axios from "axios";

import Hero from "../components/Layout/Hero";
import PlushToysandTeddiesCollection from "../components/Products/PlushToysandTeddiesCollection";
import NewArrivals from "../components/Products/NewArrivals";
import ProductDetail from "../components/Products/ProductDetail";
import ProductGrid from "../components/Products/ProductGrid";
import FeaturesCollection from "../components/Products/FeaturesCollection";
import FeaturesSection from "../components/Products/FeaturesSection";

import { fetchProductsByFilters } from "../redux/slices/productSlice";

const Home = () => {
  const dispatch = useDispatch();

  const { products, loading, error } = useSelector(
    (state) => state.products
  );

  const [bestSellerProduct, setBestSellerProduct] = useState(null);

  useEffect(() => {
    // Fetch products via Redux
    dispatch(
      fetchProductsByFilters({
        gender: "Women",
        category: "Bottom Wear",
        limit: 8,
      })
    );

    // Fetch best seller product
    const fetchBestseller = async () => {
      try {
        const response = await axios.get(
          `${import.meta.env.VITE_BACKEND_URL}/api/products/best-seller`
        );
        setBestSellerProduct(response.data);
      } catch (error) {
        console.error("Error fetching bestseller:", error);
      }
    };

    fetchBestseller();
  }, [dispatch]);

  return (
    <div>
      <Hero />
      <PlushToysandTeddiesCollection />
      <NewArrivals />

      {/* Best Seller */}
      <h2 className="text-3xl text-center font-bold mb-4">
        Best Seller
      </h2>

      {bestSellerProduct ? (
        <ProductDetail productId={bestSellerProduct._id} />
      ) : (
        <p className="text-center">Loading best seller product...</p>
      )}

      <div className="container mx-auto">
        <h2 className="text-3xl text-center font-bold mb-4">
          Top Teddies Products
        </h2>
        <ProductGrid
          products={products}
          loading={loading}
          error={error}
        />
      </div>

      <FeaturesCollection />
      <FeaturesSection />
    </div>
  );
};

export default Home;
