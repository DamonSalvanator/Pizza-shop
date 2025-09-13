import React, { useState } from "react";
import { useDispatch,useSelector } from "react-redux";
import { addToCart } from "../actions/cartAction";
const Pizza = ({ pizza }) => {
  const [varient,setvarient]=useState('small')
  const [quantity,setQuantity]=useState(1);

  const dispatch=useDispatch()

  const addToCartHandler=()=>{
    dispatch(addToCart(pizza,quantity,varient))
  }

  return (
    <div className="w-90 bg-white shadow-lg rounded-2xl  cursor-pointer overflow-hidden hover:shadow-xl transition m-3">
      {/* Image */}
      <img loading="lazy"
        src={pizza.image}
        alt={pizza.name}
        className="w-full h-40 object-contain"
      />

      {/* Content */}
      <div className="p-4">
        {/* Name & Category */}
        <h2 className="text-xl font-bold text-gray-800">{pizza.name}</h2>
        <p className="text-sm text-gray-500 mb-2">Category: {pizza.category}</p>

        {/* Description */}
        <p className="text-gray-600 text-sm mb-3">{pizza.description}</p>

        <div className="flex flex-row gap-5 ">
          <div>
            <h5>Varients</h5>
            <select value={varient} onChange={e=>setvarient(e.target.value)} className="text-white rounded-xl p-1 bg-black" >
              {pizza.varients.map((varient) => (
                <option  >{varient}</option>
              ))}
            </select >
          </div>
          <div>
            <h5>Quantity</h5>

            <select value={quantity} onChange={e =>setQuantity(e.target.value)} className="text-zinc-200 rounded-xl p-1 bg-black" >
              {[...Array(10)
                .keys()]
                .map((v, i) => <option value={i + 1} >{i + 1}</option>)}
            </select>
          </div>
        </div>

        {/* Prices */}
        <div className="text-gray-700 font-bold mt-2">
         <p>price :{pizza.prices[0][varient]*quantity} Rs/-</p>
        </div>

        {/* Add to cart button */}
        <button onClick={addToCartHandler} className="mt-4 w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition">
          Add to Cart
        </button>
      </div>
    </div>
  );
};

export default Pizza;
