import React from "react";
import { Link } from "react-router-dom";
import { MdLocalOffer } from "react-icons/md";
const Topbar = () => {
  return (
    <nav className="bg-gray-900 text-white px-6 py-3 shadow-md">
      <div className="container mx-auto flex justify-between items-center">
        {/* Logo / Brand */}
        <div className="text-xl   font-bold">
          <Link to="/"><MdLocalOffer  className="inline text-orange-400"/> Free Home Delivery on Order Above 500/- Ruppess</Link>
        </div>

        {/* Nav Links */}
        <ul className="flex space-x-6">
          <li>
            <Link
              to="/"
              className="hover:text-blue-400 transition duration-200"
            >
              Home
            </Link>
          </li>
          <li>
            <Link
              to="/about"
              className="hover:text-blue-400 transition duration-200"
            >
              About Us
            </Link>
          </li>
          <li>
            <Link
              to="/contact"
              className="hover:text-blue-400 transition duration-200"
            >
              Contact Us
            </Link>
          </li>
          <li>
            <Link
              to="/policy"
              className="hover:text-blue-400 transition duration-200"
            >
              Terms & Policy
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Topbar;
