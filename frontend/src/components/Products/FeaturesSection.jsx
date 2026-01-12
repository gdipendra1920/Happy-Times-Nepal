import React from "react";
import {
  HiShoppingBag,
  HiArrowPathRoundedSquare,
  HiOutlineCreditCard,
} from "react-icons/hi2";

/**
 * FeaturesSection Component
 * -------------------------
 * Displays key store features such as shipping, returns,
 * and secure checkout in a responsive grid layout.
 */
const FeaturesSection = () => {
  return (
    <section className="py-16 px-4 bg-white">
      {/* Features Grid */}
      <div className="container mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
        
        {/* Feature 1: Shipping */}
        <div className="flex flex-col items-center">
          <div className="p-4 rounded-full bg-gray-100 mb-4">
            <HiShoppingBag className="text-2xl text-gray-800" />
          </div>
          <h4 className="tracking-tighter mb-2 font-semibold">
            INTERNATIONAL SHIPPING AT MINIMUM COST
          </h4>
          <p className="text-gray-600 text-sm tracking-tighter">
            On all orders
          </p>
        </div>

        {/* Feature 2: Returns */}
        <div className="flex flex-col items-center">
          <div className="p-4 rounded-full bg-gray-100 mb-4">
            <HiArrowPathRoundedSquare className="text-2xl text-gray-800" />
          </div>
          <h4 className="tracking-tighter mb-2 font-semibold">
            30 DAYS RETURN
          </h4>
          <p className="text-gray-600 text-sm tracking-tighter">
            Money back guarantee
          </p>
        </div>

        {/* Feature 3: Secure Checkout */}
        <div className="flex flex-col items-center">
          <div className="p-4 rounded-full bg-gray-100 mb-4">
            <HiOutlineCreditCard className="text-2xl text-gray-800" />
          </div>
          <h4 className="tracking-tighter mb-2 font-semibold">
            SECURE CHECKOUT
          </h4>
          <p className="text-gray-600 text-sm tracking-tighter">
            100% secure checkout process
          </p>
        </div>

      </div>
    </section>
  );
};

export default FeaturesSection;
