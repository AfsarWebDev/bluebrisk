import React from 'react'
import { Link } from 'react-router-dom'
import { assets } from '../assets/assets'

const Hero = () => {
  return (
    <div className="flex flex-col sm:flex-row border border-gray-200">
      
      {/* Left Section */}
      <div className="w-full sm:w-1/2 flex items-center justify-center px-6 py-12">
        <div className="text-[#414141] max-w-md">
          <div className="flex items-center gap-2 mb-3">
            <span className="w-8 h-[2px] bg-[#414141]" />
            <p className="text-sm font-medium tracking-wide">
              OUR BESTSELLERS
            </p>
          </div>

          <h1 className="prata-regular text-3xl sm:text-4xl lg:text-5xl leading-tight mb-5">
            Latest Arrivals
          </h1>

          {/* CTA Button */}
          <Link
            to="/collection"
            className="inline-flex items-center gap-3 px-7 py-3
            border border-black rounded-full text-black text-sm font-semibold
            transition-all duration-150
            hover:bg-black hover:text-white
            hover:scale-[1.03] hover:shadow-md"
          >
            SHOP NOW
            <span className="w-6 h-[2px] bg-current"></span>
          </Link>
        </div>
      </div>

      {/* Right Section */}
      <div className="w-full sm:w-1/2">
        <img
          src={assets.hero_img}
          alt="Latest Arrivals"
          className="w-full h-[260px] sm:h-full object-cover"
        />
      </div>
    </div>
  )
}

export default Hero