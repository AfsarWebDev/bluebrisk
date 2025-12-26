import React, { useContext, useEffect, useState } from 'react'
import { ShopContext } from '../context/ShopContext'
import { assets } from '../assets/assets'
import Title from '../components/Title'
import ProductItem from '../components/ProductItem'

const Collection = () => {
  const { products, search, showSearch } = useContext(ShopContext)
  const [showFilter, setShowFilter] = useState(false)
  const [filterProducts, setFilterProducts] = useState(products || [])
  const [category, setCategory] = useState([])
  const [subCategory, setSubCategory] = useState([])
  const [sortType, setSortType] = useState('relevant')

  const toggleCategory = (e) => {
    if (category.includes(e.target.value)) {setCategory(prev => prev.filter(item => item !== e.target.value))
    } else {
      setCategory(prev => [...prev, e.target.value])
    }
  }

  const toggleSubCategory = (e) => {
    if (subCategory.includes(e.target.value)) {
      setSubCategory(prev => prev.filter(item => item !== e.target.value))
    } else {
      setSubCategory(prev => [...prev, e.target.value])
    }
  }

  const applyFilter = () => {
    let productsCopy = [...products]
    if (showSearch && search) { productsCopy = productsCopy.filter(item => item.name.toLowerCase().includes(search.toLowerCase()))
    }

    if (category.length > 0) { productsCopy = productsCopy.filter(item => category.includes(item.category))
    }

    if (subCategory.length > 0) { productsCopy = productsCopy.filter(item => subCategory.includes(item.subCategory))
    }
    setFilterProducts(productsCopy)
  }

  const sortProduct = () => {
    let fpCopy = [...filterProducts]
    if (sortType === 'low-high') {
      fpCopy.sort((a, b) => a.price - b.price)
    } else if (sortType === 'high-low') {
      fpCopy.sort((a, b) => b.price - a.price)}
    setFilterProducts(fpCopy)
  }

  useEffect(() => { applyFilter() }, [category, subCategory, search, showSearch])
  useEffect(() => { sortProduct()}, [sortType])

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10">
      <div className="flex flex-col sm:flex-row gap-8">
        
        {/* FILTER SIDEBAR */}
        <div className="sm:w-64">
          <p onClick={() => setShowFilter(!showFilter)}
            className="flex items-center justify-between sm:block text-lg font-medium cursor-pointer mb-4">
            Filters
            <img src={assets.dropdown_icon} className={`h-3 sm:hidden transition ${showFilter ? 'rotate-90' : ''}`} alt=""/>
          </p>

          <div className={`space-y-6 ${ showFilter ? 'block' : 'hidden sm:block'}`}>
            {/* Category */}
            <div className="bg-white rounded-xl shadow-sm p-5">
              <p className="mb-3 font-medium"> Categories</p>
              <div className="space-y-2 text-sm text-gray-600">
                {['Men', 'Women', 'Kids'].map(item => (
                  <label key={item} className="flex gap-2 cursor-pointer">
                    <input type="checkbox" value={item}
                      onChange={toggleCategory}/>{item}
                  </label>
                ))}
              </div>
            </div>

            {/* Sub Category */}
            <div className="bg-white rounded-xl shadow-sm p-5">
              <p className="mb-3 font-medium">Type</p>
              <div className="space-y-2 text-sm text-gray-600">
                {['Topwear', 'Bottomwear', 'Winterwear'].map(item => (
                  <label key={item} className="flex gap-2 cursor-pointer">
                    <input type="checkbox" value={item}
                      onChange={toggleSubCategory}/>{item}
                  </label>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* PRODUCTS */}
        <div className="flex-1">
          <div className="flex items-center justify-between mb-6">
            <Title text1="ALL" text2="COLLECTIONS" />
            <select onChange={(e) => setSortType(e.target.value)}
              className="border rounded-lg px-3 py-2 text-sm outline-none">
              <option value="relevant">Sort: Relevant</option>
              <option value="low-high">Price: Low to High</option>
              <option value="high-low">Price: High to Low</option>
            </select>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
            {filterProducts.map((item) => (
              <ProductItem key={item._id} id={item._id} name={item.name} price={item.price} image={item.image}/>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default Collection