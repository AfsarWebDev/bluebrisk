import React, { useContext } from 'react'
import { Link } from 'react-router-dom'
import { ShopContext } from '../context/ShopContext'

const ProductItem = ({ id, image, name, price }) => {
  const { currency } = useContext(ShopContext)

  return (
    <Link to={`/product/${id}`} className="group block">
      
      <div className="bg-white rounded-xl overflow-hidden transition-shadow duration-300 group-hover:shadow-md">
        
        {/* Image */}
        <div className="relative bg-gray-100 aspect-[3/4] overflow-hidden">
          <img
            src={image?.[0]}
            alt={name}
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
        </div>

        {/* Content */}
        <div className="p-4">
          <p className="text-sm font-medium text-gray-800 line-clamp-2">
            {name}
          </p>
          <p className="mt-1 text-sm font-semibold text-black">
            {currency}{price}
          </p>
        </div>
      </div>
    </Link>
  )
}

export default ProductItem