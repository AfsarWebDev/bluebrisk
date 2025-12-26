import React, { useContext, useEffect, useState } from 'react'
import { ShopContext } from '../context/ShopContext'
import ProductItem from './ProductItem'
import Title from './Title'

const LatestCollection = () => {
  const { products } = useContext(ShopContext)
  const [latestProducts, setLatestProducts] = useState([])

  useEffect(() => {
    if (products?.length) {
      setLatestProducts(products.slice(0, 10))
    }
  }, [products])

  return (
    <div className="my-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      
      {/* Heading */}
      <div className="text-center py-6">
        <Title text1="LATEST" text2="COLLECTIONS" />
        <p className="max-w-3xl mx-auto mt-3 text-sm sm:text-base text-gray-600 leading-relaxed">
          Discover BlueBrisk’s newest arrivals—crafted for men, women, and kids who value comfort, style, and everyday confidence. From casual essentials to statement pieces, our latest collection blends modern trends with timeless designs.
        </p>
      </div>

      {/* Products Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-x-4 gap-y-8">
        {latestProducts.map((item) => (
          <ProductItem
            key={item._id}
            id={item._id}
            image={item.image}
            name={item.name}
            price={item.price}
          />
        ))}
      </div>
    </div>
  )
}

export default LatestCollection