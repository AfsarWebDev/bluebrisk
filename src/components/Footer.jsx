import { assets } from '../assets/assets'
import { Link } from 'react-router-dom'

const Footer = () => {
  return (
    <footer className="bg-gray-200 mt-24 text-gray-700">
      <div className="max-w-7xl mx-auto px-4 py-10 grid grid-cols-3 gap-6 text-xs sm:text-sm">
        {/* Brand */}
        <div className="text-left">
          <img src={assets.logo} className="w-28 mb-4"
            alt="BlueBrisk logo"/>
          <p className="text-gray-600 leading-relaxed max-w-xs">
            BlueBrisk offers modern fashion for men, women, and kids — crafted
            for comfort, quality, and everyday confidence.</p>
        </div>

        {/* Company */}
        <div className="text-center">
        <h4 className="font-semibold mb-4 tracking-wide text-gray-900">COMPANY</h4>
          <ul className="flex flex-col gap-2">
            <Link to="/" className="hover:text-black transition">Home</Link>
            <Link to="/collection" className="hover:text-black transition">Shop</Link>
            <Link to="/about" className="hover:text-black transition">About Us</Link>
            <Link to="/contact" className="hover:text-black transition">Contact</Link>
          </ul>
        </div>

        {/* Support */}
        <div className="text-right">
          <h4 className="font-semibold mb-4 tracking-wide text-gray-900">SUPPORT</h4>
          <ul className="flex flex-col gap-2">
            <li>Delivery Information</li>
            <li>Returns & Exchange</li>
            <li>Privacy Policy</li>
            <li>Terms & Conditions</li>
          </ul>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-300 text-center py-4 text-[11px] sm:text-xs text-gray-700">
        © {new Date().getFullYear()} BlueBrisk. All rights reserved.
      </div>
    </footer>
  )
}

export default Footer