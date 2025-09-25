"use client"; // Required for interactive components in Next.js App Router
import Link from "next/link";
import { useState } from "react";
import { FiMenu, FiX, FiShoppingCart } from "react-icons/fi";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          {/* Logo */}
          <div className="flex-shrink-0">
            <Link href="/">
              <h1 className="text-2xl font-bold text-blue-600 hover:text-blue-800 cursor-pointer">
                BookStore
              </h1>
            </Link>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-8 items-center">
            <Link href="/" className="text-gray-700 hover:text-blue-600 transition duration-300">
              Home
            </Link>
            <Link href="/shop" className="text-gray-700 hover:text-blue-600 transition duration-300">
              Shop
            </Link>
            <Link href="/about" className="text-gray-700 hover:text-blue-600 transition duration-300">
              About
            </Link>
            <Link href="/contact" className="text-gray-700 hover:text-blue-600 transition duration-300">
              Contact
            </Link>

            {/* Cart Icon */}
            <div className="relative">
              <FiShoppingCart className="text-gray-700 w-6 h-6 hover:text-blue-600 transition duration-300 cursor-pointer" />
              <span className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full text-xs w-5 h-5 flex items-center justify-center">
                3
              </span>
            </div>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button onClick={toggleMenu}>
              {isOpen ? (
                <FiX className="w-6 h-6 text-gray-700" />
              ) : (
                <FiMenu className="w-6 h-6 text-gray-700" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white px-2 pt-2 pb-3 space-y-1 shadow-lg">
          <Link href="/" className="block text-gray-700 hover:text-blue-600 px-3 py-2 rounded-md transition duration-300">
            Home
          </Link>
          <Link href="/shop" className="block text-gray-700 hover:text-blue-600 px-3 py-2 rounded-md transition duration-300">
            Shop
          </Link>
          <Link href="/about" className="block text-gray-700 hover:text-blue-600 px-3 py-2 rounded-md transition duration-300">
            About
          </Link>
          <Link href="/contact" className="block text-gray-700 hover:text-blue-600 px-3 py-2 rounded-md transition duration-300">
            Contact
          </Link>
        </div>
      )}
    </nav>
  );
}
