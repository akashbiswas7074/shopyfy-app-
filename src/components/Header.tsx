"use client";

import Image from "next/image";
import { useState } from "react";

export default function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };


  return (
    <header className="w-full h-fit sticky top-0 z-50 bg-lightbrown shadow-sm">
      {/* Navbar */}
      <nav className="w-[94%] mx-auto h-20 flex items-center justify-between">
        {/* nav sec 1 */}
        <div className="flex items-center">
          <Image 
            className="w-[7.2rem] h-fit mx-4 cursor-pointer" 
            src="/images/logo-shopify.png" 
            alt="logo"
            width={115}
            height={40}
          />
          <ul className="hidden font lg:flex text-md">
            <li className="relative group">
              <button 
                className="font-semibold mx-4 text-slate-600 hover:text-black flex items-center"
                onMouseEnter={() => setActiveDropdown('start')}
                onMouseLeave={() => setActiveDropdown(null)}
              >
                Start  
                <Image 
                  className={`w-[9px] inline-block m-1 transition-transform duration-200 ${activeDropdown === 'start' ? 'rotate-180' : ''}`}
                  src="/images/arrow-down.png" 
                  alt="arrow-down icon"
                  width={9}
                  height={9}
                />
              </button>
              {activeDropdown === 'start' && (
                <div className="absolute top-full left-0 mt-2 w-64 bg-white rounded-lg shadow-lg border p-4 z-50">
                  <div className="space-y-2">
                    <a href="#" className="block py-2 px-3 text-sm text-gray-700 hover:bg-gray-100 rounded">Start your business</a>
                    <a href="#" className="block py-2 px-3 text-sm text-gray-700 hover:bg-gray-100 rounded">Sell online</a>
                    <a href="#" className="block py-2 px-3 text-sm text-gray-700 hover:bg-gray-100 rounded">Point of sale</a>
                    <a href="#" className="block py-2 px-3 text-sm text-gray-700 hover:bg-gray-100 rounded">Marketing</a>
                  </div>
                </div>
              )}
            </li>
            <li className="relative group">
              <button 
                className="font-semibold mx-4 text-slate-600 hover:text-black flex items-center"
                onMouseEnter={() => setActiveDropdown('sell')}
                onMouseLeave={() => setActiveDropdown(null)}
              >
                Sell   
                <Image 
                  className={`w-[9px] inline-block m-1 transition-transform duration-200 ${activeDropdown === 'sell' ? 'rotate-180' : ''}`}
                  src="/images/arrow-down.png" 
                  alt="arrow-down icon"
                  width={9}
                  height={9}
                />
              </button>
              {activeDropdown === 'sell' && (
                <div className="absolute top-full left-0 mt-2 w-64 bg-white rounded-lg shadow-lg border p-4 z-50">
                  <div className="space-y-2">
                    <a href="#" className="block py-2 px-3 text-sm text-gray-700 hover:bg-gray-100 rounded">Online store</a>
                    <a href="#" className="block py-2 px-3 text-sm text-gray-700 hover:bg-gray-100 rounded">Point of sale</a>
                    <a href="#" className="block py-2 px-3 text-sm text-gray-700 hover:bg-gray-100 rounded">Buy button</a>
                    <a href="#" className="block py-2 px-3 text-sm text-gray-700 hover:bg-gray-100 rounded">Checkout</a>
                  </div>
                </div>
              )}
            </li>
            <li className="relative group">
              <button 
                className="font-semibold mx-4 text-slate-600 hover:text-black flex items-center"
                onMouseEnter={() => setActiveDropdown('market')}
                onMouseLeave={() => setActiveDropdown(null)}
              >
                Market 
                <Image 
                  className={`w-[9px] inline-block m-1 transition-transform duration-200 ${activeDropdown === 'market' ? 'rotate-180' : ''}`}
                  src="/images/arrow-down.png" 
                  alt="arrow-down icon"
                  width={9}
                  height={9}
                />
              </button>
              {activeDropdown === 'market' && (
                <div className="absolute top-full left-0 mt-2 w-64 bg-white rounded-lg shadow-lg border p-4 z-50">
                  <div className="space-y-2">
                    <a href="#" className="block py-2 px-3 text-sm text-gray-700 hover:bg-gray-100 rounded">Facebook</a>
                    <a href="#" className="block py-2 px-3 text-sm text-gray-700 hover:bg-gray-100 rounded">Instagram</a>
                    <a href="#" className="block py-2 px-3 text-sm text-gray-700 hover:bg-gray-100 rounded">Google</a>
                    <a href="#" className="block py-2 px-3 text-sm text-gray-700 hover:bg-gray-100 rounded">TikTok</a>
                  </div>
                </div>
              )}
            </li>
            <li className="relative group">
              <button 
                className="font-semibold mx-4 text-slate-600 hover:text-black flex items-center"
                onMouseEnter={() => setActiveDropdown('manage')}
                onMouseLeave={() => setActiveDropdown(null)}
              >
                Manage 
                <Image 
                  className={`w-[9px] inline-block m-1 transition-transform duration-200 ${activeDropdown === 'manage' ? 'rotate-180' : ''}`}
                  src="/images/arrow-down.png" 
                  alt="arrow-down icon"
                  width={9}
                  height={9}
                />
              </button>
              {activeDropdown === 'manage' && (
                <div className="absolute top-full left-0 mt-2 w-64 bg-white rounded-lg shadow-lg border p-4 z-50">
                  <div className="space-y-2">
                    <a href="#" className="block py-2 px-3 text-sm text-gray-700 hover:bg-gray-100 rounded">Analytics</a>
                    <a href="#" className="block py-2 px-3 text-sm text-gray-700 hover:bg-gray-100 rounded">Reports</a>
                    <a href="#" className="block py-2 px-3 text-sm text-gray-700 hover:bg-gray-100 rounded">Live view</a>
                    <a href="#" className="block py-2 px-3 text-sm text-gray-700 hover:bg-gray-100 rounded">Inventory</a>
                  </div>
                </div>
              )}
            </li>
          </ul>
        </div>
        {/* nav sec 2 */}
        <div className="flex items-center">
          <ul className="hidden lg:flex text-md">
            <a href="#" className="font-semibold mx-4 text-slate-600 hover:text-black transition-colors duration-200">Pricing</a>
            <li className="relative group">
              <button 
                className="font-semibold mx-4 text-slate-600 hover:text-black flex items-center"
                onMouseEnter={() => setActiveDropdown('learn')}
                onMouseLeave={() => setActiveDropdown(null)}
              >
                Learn 
                <Image 
                  className={`w-[9px] inline-block m-1 transition-transform duration-200 ${activeDropdown === 'learn' ? 'rotate-180' : ''}`}
                  src="/images/arrow-down.png" 
                  alt="arrow-down icon"
                  width={9}
                  height={9}
                />
              </button>
              {activeDropdown === 'learn' && (
                <div className="absolute top-full left-0 mt-2 w-64 bg-white rounded-lg shadow-lg border p-4 z-50">
                  <div className="space-y-2">
                    <a href="#" className="block py-2 px-3 text-sm text-gray-700 hover:bg-gray-100 rounded">Help center</a>
                    <a href="#" className="block py-2 px-3 text-sm text-gray-700 hover:bg-gray-100 rounded">Blog</a>
                    <a href="#" className="block py-2 px-3 text-sm text-gray-700 hover:bg-gray-100 rounded">Community</a>
                    <a href="#" className="block py-2 px-3 text-sm text-gray-700 hover:bg-gray-100 rounded">Academy</a>
                  </div>
                </div>
              )}
            </li>
          </ul>
                 <a href="/login" className="font-semibold mx-4 text-slate-600 hover:text-black transition-colors duration-200">Log in</a>
                 {/* Cart Icon */}
                 <a href="/cart" className="mx-4 text-slate-600 hover:text-black transition-colors duration-200">
                   <i className="fa-solid fa-shopping-cart text-xl"></i>
                 </a>
                 {/* button */}
                 <a href="/register" className="hidden lg:block btn-primary mx-4">
                   Try for free
                 </a>
          {/* hamburger menu icon */}
          <button 
            className="block lg:hidden w-8 ml-4 p-1"
            onClick={toggleMobileMenu}
            aria-label="Toggle mobile menu"
          >
            <div className={`w-6 h-6 flex flex-col justify-center items-center transition-all duration-300 ${isMobileMenuOpen ? 'rotate-45' : ''}`}>
              <span className={`block w-5 h-0.5 bg-gray-600 transition-all duration-300 ${isMobileMenuOpen ? 'rotate-90 translate-y-0' : '-translate-y-1'}`}></span>
              <span className={`block w-5 h-0.5 bg-gray-600 transition-all duration-300 ${isMobileMenuOpen ? 'opacity-0' : 'opacity-100'}`}></span>
              <span className={`block w-5 h-0.5 bg-gray-600 transition-all duration-300 ${isMobileMenuOpen ? '-rotate-90 -translate-y-0' : 'translate-y-1'}`}></span>
            </div>
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <div className={`lg:hidden transition-all duration-300 ease-in-out ${isMobileMenuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'} overflow-hidden`}>
        <div className="bg-white border-t border-gray-200 shadow-lg">
          <div className="px-4 py-6 space-y-4">
                   <a href="/products" className="block py-2 text-lg font-semibold text-gray-700 hover:text-lightgreen transition-colors">Products</a>
                   <a href="/cart" className="block py-2 text-lg font-semibold text-gray-700 hover:text-lightgreen transition-colors">Cart</a>
                   <a href="/dashboard" className="block py-2 text-lg font-semibold text-gray-700 hover:text-lightgreen transition-colors">Dashboard</a>
                   <a href="/login" className="block py-2 text-lg font-semibold text-gray-700 hover:text-lightgreen transition-colors">Login</a>
                   <a href="/register" className="block py-2 text-lg font-semibold text-gray-700 hover:text-lightgreen transition-colors">Register</a>
            <div className="pt-4 border-t border-gray-200">
              <button className="w-full btn-primary">
                Try for free
              </button>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
