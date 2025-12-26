import React from 'react'
import Title from '../components/Title'
import { assets } from '../assets/assets'
import NewsletterBox from '../components/NewsletterBox'

const Contact = () => {
  return (
    <div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10">
        {/* PAGE TITLE */}
        <div className="text-center mb-12">
          <Title text1="CONTACT" text2="US" />
        </div>

        {/* CONTACT CONTENT */}
        <div className="flex flex-col md:flex-row items-center gap-14 mb-24">
          <img
            src={assets.contact_img}
            alt="Contact BlueBrisk"
            className="w-full md:w-1/2 max-w-lg rounded-2xl object-cover"
          />

          <div className="flex flex-col gap-6 text-gray-600 md:w-1/2">
            <h3 className="text-xl font-semibold text-gray-800">
              BlueBrisk Store
            </h3>
            <p>
              Suite 350, Downtown Avenue<br />
              New Delhi, India
            </p>
            <p>
              Email:{' '}
              <span className="text-gray-800 font-medium">
                support@bluebrisk.com
              </span>
            </p>

            <div className="pt-6">
              <h3 className="text-xl font-semibold text-gray-800">
                Careers at BlueBrisk
              </h3>
              <p className="text-gray-500 mt-2">
                We’re always looking for passionate people to join our growing
                fashion brand.
              </p>
            </div>

            <button
              className="mt-4 inline-flex items-center justify-center
                         border border-black rounded-full px-8 py-3 text-sm
                         text-black hover:bg-black hover:text-white
                         transition-all duration-300 w-fit"
            >
              Explore Careers
            </button>
          </div>
        </div>

        {/* NEWSLETTER */}
        <NewsletterBox />
      </div>
    </div>
  )
}

export default Contact