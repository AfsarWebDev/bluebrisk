import { useContext, useEffect, useState } from 'react'
import { ShopContext } from '../context/ShopContext'
import ProductItem from './ProductItem'
import Title from './Title'

const BestSeller = () => {
  const { products } = useContext(ShopContext)
  const [bestSeller, setBestSeller] = useState([])

  useEffect(() => {
    if (!products || products.length === 0) return
    const bestProduct = products.filter(item => item.bestseller)
    setBestSeller(bestProduct.slice(0, 5))
  }, [products])

  return (
    <div className="my-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      
      {/* Heading */}
      <div className="text-center py-6">
        <Title text1="BEST" text2="SELLER" />
        <p className="max-w-3xl mx-auto mt-3 text-sm sm:text-base text-gray-600 leading-relaxed">
          Loved by our customers and trusted for quality, BlueBrisk’s best sellers feature our most popular styles across men’s, women’s, and kids’ wear. These are the pieces everyone’s wearing—comfortable, versatile, and made to last.
        </p>
      </div>

      {/* Products */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-x-4 gap-y-8">
        {bestSeller.map((item) => (
          <ProductItem
            key={item._id}
            id={item._id}
            name={item.name}
            image={item.image}
            price={item.price}
          />
        ))}
      </div>
    </div>
  )
}

export default BestSeller