import React from 'react'
import Title from '../components/Title'
import NewsletterBox from '../components/NewsletterBox'
import { assets } from '../assets/assets'

const About = () => {
  return (
    <div>
      {/* ABOUT TITLE */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10">
        <div className="text-center mb-10">
          <Title text1="ABOUT" text2="US" />
        </div>

        {/* ABOUT CONTENT */}
        <div className="flex flex-col md:flex-row items-center gap-12">
          <img src={assets.about_img} alt="About BlueBrisk"
            className="w-full md:w-1/2 rounded-2xl object-cover"/>

          <div className="md:w-1/2 flex flex-col gap-5 text-gray-600 leading-relaxed">
            <p>BlueBrisk is a modern fashion brand delivering stylish, comfortable, and affordable clothing for men, women, and kids.
            </p>
            <p>From everyday essentials to trend-driven designs, we focus on quality craftsmanship and effortless style for every age.
            </p>

            <h3 className="text-lg font-semibold text-gray-800 mt-4">Our Mission
            </h3>
            <p>To make fashion accessible and enjoyable by offering thoughtfully designed apparel that blends comfort, durability, and modern style.
            </p>
          </div>
        </div>

        {/* WHY CHOOSE US */}
        <div className="mt-20">
          <div className="text-center mb-10">
            <Title text1="WHY" text2="CHOOSE US" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-md transition">
              <h4 className="font-semibold text-gray-800 mb-3">Quality Assurance
              </h4>
              <p className="text-gray-600 text-sm">
                Every BlueBrisk product goes through strict quality checks to ensure comfort, durability, and long-lasting wear.
              </p>
            </div>

            <div className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-md transition">
              <h4 className="font-semibold text-gray-800 mb-3">Convenience
              </h4>
              <p className="text-gray-600 text-sm">
                Easy browsing, secure payments, fast delivery, and hassle-free returns—shopping made simple.
              </p>
            </div>

            <div className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-md transition">
              <h4 className="font-semibold text-gray-800 mb-3">Exceptional Support
              </h4>
              <p className="text-gray-600 text-sm">
                Our dedicated support team is always ready to assist you before and after your purchase.
              </p>
            </div>
          </div>
        </div>

        {/* NEWSLETTER */}
        <div className="mt-24">
          <NewsletterBox />
        </div>
      </div>
    </div>
  )
}

export default About