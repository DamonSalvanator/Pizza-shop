import React from "react";
import { useSelector,useDispatch } from "react-redux";
import { IoAddCircleOutline } from "react-icons/io5";
import { IoTrashOutline } from "react-icons/io5";
import { AiOutlineMinusCircle } from "react-icons/ai";
import {addToCart,deleteFormCart} from '../actions/cartAction.js'

const CartScreen = () => {
  const cartState = useSelector((state) => state.cartReducer);
  const cartItems = cartState.cartItems;
  const dispatch=useDispatch();

  const subTotal=cartItems.reduce((x,item)=> x+ item.price,0)


  return (
    <div className="flex flex-col md:flex-row justify-between gap-8 p-6">
      {/* Left - Cart Items */}
      <div className="w-full md:w-2/3">
        <h1 className="text-2xl font-bold mb-6">🛒 Your Cart</h1>

        {cartItems.length === 0 ? (
          <p className="text-gray-500">Your cart is empty.</p>
        ) : (
          <div className="space-y-5">
            {cartItems.map((item) => (
              <div
                key={item._id + item.varient}
                className="flex items-center justify-between bg-white shadow-md rounded-2xl p-4 hover:shadow-lg transition"
              >
                {/* Image */}
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-20 h-20 object-cover rounded-lg"
                />

              
                {/* Details */}
                <div className="flex-1 ml-4">
                  <h4 className="text-lg font-semibold">
                    {item.name}{" "}
                    <span className="text-gray-500">[{item.varient}]</span>
                  </h4>
                  <p className="text-sm text-gray-600">
                    {item.Quantity} × {item.prices[0][item.varient]} ={" "}
                    <span className="font-semibold text-green-600">
                      ₹{item.price}
                    </span>
                  </p>
                </div>

                {/* Quantity Controls */}
                <div className="flex items-center gap-2">
                  <AiOutlineMinusCircle  onClick={()=>{dispatch(addToCart(item,item.Quantity-1,item.varient))}} className="text-red-500 text-2xl cursor-pointer hover:scale-110 transition" />
                  <span className="font-semibold">{item.Quantity}</span>
                  <IoAddCircleOutline onClick={()=>{dispatch(addToCart(item,item.Quantity+1,item.varient))}} className="text-green-500 text-2xl cursor-pointer hover:scale-110 transition" />
                    <IoTrashOutline className="cursor-pointer " onClick={()=> dispatch(deleteFormCart(item))} />
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Right - Payment Box */}
      <div className="w-full md:w-1/3 bg-white shadow-lg rounded-2xl p-6 h-fit">
        <h2 className="text-xl font-bold mb-4">💳 Payment Gateway</h2>
        <p className="text-gray-500">
          Add your payment details here to complete the purchase.
        </p>
        <h4>SUb Total</h4>
        <h4>Rs :{subTotal} /-</h4>
        <button className="bg-green-200 p-2 text-black font bold rounded-xl mt-4">Checkout --👉</button>
      </div>
    </div>
  );
};

export default CartScreen;
