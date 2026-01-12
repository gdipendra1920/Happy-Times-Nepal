import React from 'react'
import { Link } from 'react-router-dom'
import heroImg from "../../assets/Doll.jpg"

const Hero = () => {
  return (
    <section className="relative">
      {/* Hero Background Image */}
      <img
        src={heroImg}
        alt="Happy Times Nepal – Gift Collection"
        loading="eager"
        className="w-full h-[400px] md:h-[600px] lg:h-[750px] object-cover"
      />

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black bg-opacity-5 flex items-center justify-center">
        
        {/* Hero Content */}
        <div className="text-center text-white p-6">
          
          {/* Heading */}
          <h1 className="text-4xl md:text-9xl font-bold tracking-tighter uppercase mb-4">
            Gifts <br /> Ready
          </h1>

          {/* Subtitle */}
          <p className="text-sm tracking-tight md:text-lg mb-6 max-w-xl mx-auto">
            Explore our great variety of dolls — shipped worldwide.
          </p>

          {/* CTA Button */}
          <Link
            to="#"
            className="inline-block bg-white text-gray-950 px-6 py-2 rounded-sm text-lg
                       hover:bg-green-600 hover:text-white transition-colors duration-300"
          >
            Buy Now
          </Link>
        </div>
      </div>
    </section>
  )
}

export default Hero
