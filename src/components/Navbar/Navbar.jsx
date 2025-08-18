import React, { useState } from "react";
import { FiShoppingCart, FiMenu, FiX } from "react-icons/fi";
import { FaLeaf } from "react-icons/fa6";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="">
     <div className="container bg-white shadow-md p-4 rounded-lg flex items-center justify-between">
       <div className="flex gap-2 items-center">
        <a href="/" className="text-xl text-yellow-600 font-bold">
          <span className="text-red-700">FRUIT </span> STORE
        </a>
        <FaLeaf className="text-green-500 text-xl" />
      </div>
      {/* Desktop Menu */}
      <div className="hidden md:flex gap-4 items-center text-lg text-gray-600">
        <a href="/" className="hover:text-yellow-600">Home</a>
        <a href="/products" className="hover:text-yellow-600">Products</a>
        <a href="/about" className="hover:text-yellow-600">About Us</a>
        <a href="/contact" className="hover:text-yellow-600">Contact</a>
        <FiShoppingCart className="text-green-500" />
      </div>
      {/* Hamburger Icon */}
      <button
        className="md:hidden text-2xl text-gray-700"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle menu"
      >
        {menuOpen ? <FiX /> : <FiMenu />}
      </button>
      {/* Mobile Menu */}
      {menuOpen && (
        <div className="absolute top-16 left-0 w-full bg-white shadow-md flex flex-col gap-4 items-center py-4 z-50 md:hidden">
          <a href="/" className="hover:text-yellow-600">Home</a>
          <a href="/products" className="hover:text-yellow-600">Products</a>
          <a href="/about" className="hover:text-yellow-600">About Us</a>
          <a href="/contact" className="hover:text-yellow-600">Contact</a>
          <FiShoppingCart className="text-green-500" />
        </div>
      )}
     </div>
    </nav>
  );
};

export default Navbar;