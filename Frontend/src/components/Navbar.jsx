import React, { useState } from "react";
import { Link } from "react-router-dom";
import pizza from "/pizza.png";
import { useSelector, useDispatch } from "react-redux";
import {loginUser, logoutUser} from '../actions/userAction'

const Navbar = () => {
  const dispatch = useDispatch();
  const cartState = useSelector((state) => state.cartReducer);
  const userState = useSelector((state) => state.loginUserReducer);
  const { currentUser } = userState;

  const [dropdownOpen, setDropdownOpen] = useState(false);



  return (
    <nav className="w-full bg-gray-100 shadow-md z-50 h-16">
      <div className="max-w-7xl mx-auto px-4 h-full flex items-center justify-between">
        {/* Logo */}
        <Link
          to="/"
          className="text-2xl font-bold text-gray-800 cursor-pointer"
        >
          <img className="h-12 w-12 object-contain" src={pizza} alt="logo" />
        </Link>

        {/* Links */}
        <div className="flex items-center space-x-4">
          {/* If user is logged in → show dropdown */}
          {currentUser ? (
            <div className="relative">
              <button
                onClick={() => setDropdownOpen(!dropdownOpen)}
                className="px-4 py-2 rounded-lg text-gray-700 bg-gray-200 hover:bg-gray-300 transition"
              >
                Hi, {currentUser.name}🔽 
              </button>

              {dropdownOpen && (
                <div className="absolute right-0 mt-2 w-40 bg-white shadow-lg rounded-lg overflow-hidden z-50">
                  <Link
                    to="/order"
                    className="block px-4 py-2 text-gray-700 hover:bg-gray-100"
                  >
                    My Orders
                  </Link>
                  <button
                    onClick={()=>{dispatch(logoutUser())}}
                    className="w-full text-left px-4 py-2 text-gray-700 hover:bg-gray-100"
                  >
                    Logout
                  </button>
                </div>
              )}
            </div>
          ) : (
            <>
              <Link
                to="/login"
                className="px-4 py-2 rounded-lg text-gray-700 hover:bg-gray-200 transition"
              >
                Login
              </Link>
              <Link
                to="/register"
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
              >
                Register
              </Link>
            </>
          )}

          {/* Cart */}
          <Link
            to="/cart"
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
          >
            Cart {cartState.cartItems.length}
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
