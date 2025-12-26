import React, { useContext, useState, useEffect } from 'react'
import { assets } from '../assets/assets'
import { Link, NavLink } from 'react-router-dom'
import { ShopContext } from '../context/ShopContext';

const Navbar = () => {
    const [visible, setVisible] = useState(false);
    const { setShowSearch, getCartCount } = useContext(ShopContext);
    useEffect(() => {
        document.body.style.overflow = visible ? 'hidden' : 'auto'
    }, [visible])
    return (
        <div className='sticky top-0 left-0 z-50 w-full bg-white flex items-center justify-between py-5 px-8 md:px-16 font-medium shadow-sm'>
            <Link to='/'> <img src={assets.logo} className='w-32 sm:w-36' alt="BrandLogo" /></Link>

            <ul className='hidden md:flex gap-8 text-sm text-gray-700 font-medium'>
                <NavLink to='/' className={({ isActive }) => `flex flex-col items-center gap-1 relative group ${isActive ? "font-bold" : "font-medium"} hover:font-bold`}>
                    {({ isActive }) => (<>
                        <p>HOME</p>
                        <hr className={`w-2/4 border-none h-[1.5px] bg-gray-700 ${isActive ? "block" : "hidden group-hover:block"}`} />
                    </>)}
                </NavLink>
                <NavLink to='/collection' className={({ isActive }) => `flex flex-col items-center gap-1 relative group ${isActive ? "font-bold" : "font-medium"} hover:font-bold`}>
                    {({ isActive }) => (<>
                        <p>COLLECTION</p>
                        <hr className={`w-2/4 border-none h-[1.5px] bg-gray-700 ${isActive ? "block" : "hidden group-hover:block"}`} />
                    </>)}
                </NavLink>
                <NavLink to='/about' className={({ isActive }) => `flex flex-col items-center gap-1 relative group ${isActive ? "font-bold" : "font-medium"} hover:font-bold`}>
                    {({ isActive }) => (<>
                        <p>ABOUT</p>
                        <hr className={`w-2/4 border-none h-[1.5px] bg-gray-700 ${isActive ? "block" : "hidden group-hover:block"}`} />
                    </>)}
                </NavLink>
                <NavLink to='/contact' className={({ isActive }) => `flex flex-col items-center gap-1 relative group ${isActive ? "font-bold" : "font-medium"} hover:font-bold`}>
                    {({ isActive }) => (<>
                        <p>CONTACT</p>
                        <hr className={`w-2/4 border-none h-[1.5px] bg-gray-700 ${isActive ? "block" : "hidden group-hover:block"}`} />
                    </>)}
                </NavLink>
            </ul>

            <div className='flex items-center gap-6'>
                <img onClick={() => setShowSearch(true)} src={assets.search_icon} className='w-5 h-5 cursor-pointer hover:opacity-50 transition' alt="" />

                <div className='group relative'>
                    <Link to='/login'><img className='w-5 h-5 cursor-pointer hover:opacity-50 transition' src={assets.profile_icon} alt="" /></Link>
                    <div className='group-hover:block hidden absolute dropdown-menu right-0 pt-4'>
                        <div className='flex flex-col gap-2 w-36 py-3 px-5 bg-slate-100 text-gray-500 rounded'>
                            <p className='cursor-pointer hover:text-black'>My Profile</p>
                            <p className='cursor-pointer hover:text-black'>Orders</p>
                            <p className='cursor-pointer hover:text-black'>Logout</p>
                        </div>
                    </div>
                </div>
                <Link to='/cart' className='relative'>
                    <img src={assets.cart_icon} className='w-5 h-5 cursor-pointer hover:opacity-50 transition' alt="" />
                    <p className='absolute right-[-5px] bottom-[-5px] w-4 text-center leading-4 bg-black text-white rounded-lg mx-3 aspect-square rounded-full text-[8px]'>{getCartCount()}</p>
                </Link>
                <img onClick={() => setVisible(true)} src={assets.menu_icon} className='w-5 cursor-pointer sm:hidden' alt="" />
            </div>
            {/* Sidebar menu for small screens */}

            <div className={`fixed top-0 right-0 h-screen w-full bg-white z-50
  transform transition-transform duration-300 ease-in-out
  ${visible ? 'translate-x-0' : 'translate-x-full'}`}>
                <div className='flex flex-col text-gray-700'>
                    <div onClick={() => setVisible(false)} className='flex items-center gap-4 p-3 cursor-pointer hover:bg-gray-100 hover:font-bold'>
                        <img className='h-4 rotate-180' src={assets.dropdown_icon} alt="" />
                        <p>Back</p>
                    </div>
                    <NavLink onClick={() => setVisible(false)} className='py-2 pl-6 border-b border-gray-200 hover:bg-gray-100 hover:font-bold' to='/' >HOME</NavLink>
                    <NavLink onClick={() => setVisible(false)} className='py-2 pl-6 border-b border-gray-200 hover:bg-gray-100 hover:font-bold' to='/collection' >COLLECTION</NavLink>
                    <NavLink onClick={() => setVisible(false)} className='py-2 pl-6 border-b border-gray-200 hover:bg-gray-100 hover:font-bold' to='/about' >ABOUT</NavLink>
                    <NavLink onClick={() => setVisible(false)} className='py-2 pl-6 border-b border-gray-200 hover:bg-gray-100 hover:font-bold' to='/contact' >CONTACT</NavLink>
                </div>
            </div>
        </div>
    )
}

export default Navbar