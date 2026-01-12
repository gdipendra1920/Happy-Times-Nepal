import React from 'react'
import { Link } from 'react-router-dom'

// Collection images
import plushToysImage from "../../assets/PlushCollection.webp"
import teddiesCollectionImage from "../../assets/TeddiesCollection.jpg"

const PlushToysandTeddiesCollection = () => {
  return (
    <section className="py-16 px-4 lg:px-0">
      {/* Container */}
      <div className="container mx-auto flex flex-col md:flex-row gap-8">

        {/* ======================
            Plush Toys Collection
           ====================== */}
        <div className="relative flex-1">
          {/* Background Image */}
          <img
            src={plushToysImage}
            alt="Plush Toys Collection"
            loading="lazy"
            className="w-full h-[700px] object-cover"
          />

          {/* Overlay Content */}
          <div className="absolute bottom-8 left-8 bg-white bg-opacity-90 p-4">
            <h2 className="text-2xl font-bold text-gray-900 mb-3">
              Plush Toys Collection
            </h2>

            {/* Navigation Link */}
            <Link
              to="/collection/all?toys=PlushToys"
              className="text-gray-900 underline"
            >
              Shop Now
            </Link>
          </div>
        </div>

        {/* ======================
            Teddies Collection
           ====================== */}
        <div className="relative flex-1">
          {/* Background Image */}
          <img
            src={teddiesCollectionImage}
            alt="Teddies Collection"
            loading="lazy"
            className="w-full h-[700px] object-cover"
          />

          {/* Overlay Content */}
          <div className="absolute bottom-8 left-8 bg-white bg-opacity-90 p-4">
            <h2 className="text-2xl font-bold text-gray-900 mb-3">
              Teddies Collection
            </h2>

            {/* Navigation Link */}
            <Link
              to="/collection/all?toys=teddies"
              className="text-gray-900 underline"
            >
              Shop Now
            </Link>
          </div>
        </div>

      </div>
    </section>
  )
}

export default PlushToysandTeddiesCollection
