import React from "react";
import { Link } from "react-router-dom";
import featured from "../../assets/collection.jpg";

/**
 * FeaturesCollection Component
 * ----------------------------
 * Displays a featured promotional section highlighting
 * a gift collection with a call-to-action button.
 */
const FeaturesCollection = () => {
  return (
    <section className="py-16 px-4 flex flex-col-reverse lg:flex-row items-center bg-green-50 rounded-3xl">
      
      {/* Left Content: Text & CTA */}
      <div className="lg:w-1/2 p-8 text-center lg:text-left">
        {/* Subtitle */}
        <h3 className="text-lg font-semibold text-gray-700 mb-2">
          For Loved Ones
        </h3>

        {/* Main Heading */}
        <h2 className="text-4xl lg:text-5xl font-bold mb-6">
          Gifts for Every Age Group
        </h2>

        {/* Description */}
        <p className="text-lg text-gray-600 mb-6">
          Discover high-quality gifts for every age and every occasion.
        </p>

        {/* Call to Action Button */}
        <Link
          to="/collection/all"
          className="inline-block bg-black text-white px-6 py-3 rounded-lg text-lg hover:bg-gray-800 transition"
        >
          Shop Now
        </Link>
      </div>

      {/* Right Content: Featured Image */}
      <div className="lg:w-1/2 w-full h-full">
        <img
          src={featured}
          alt="Featured Collection"
          className="w-full h-full object-cover lg:rounded-tr-3xl lg:rounded-br-3xl"
        />
      </div>

    </section>
  );
};

export default FeaturesCollection;
