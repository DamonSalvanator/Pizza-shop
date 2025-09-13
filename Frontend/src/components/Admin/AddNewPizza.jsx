import React, { use, useState } from "react";
import Sidebar from "./Sidebar";
import { useSelector, useDispatch } from "react-redux";
import { addPizzas } from "../../actions/pizzaAction";

const AddNewPizza = () => {
  const [name, setname] = useState("");
  const [smallPrice, setsmallPrice] = useState();
  const [mediumPrice, setmediumPrice] = useState();
  const [largePrice, setlargePrice] = useState();
  const [image, setimage] = useState("");
  const [description, setdiscription] = useState("");
  const [category, setcategory] = useState("");

  const addPizzaState=useSelector(state=> state.addPizzaReducer)
     const {loading,error,success}=addPizzaState;
  const dispatch = useDispatch();

  const submitForm = (e) => {
    e.preventDefault();
    const pizza = {
      name,
      image,
      description,
      category,
      prices: {
        small: smallPrice,
        medium: mediumPrice,
        large: largePrice,
      },
    };
    dispatch(addPizzas(pizza));
    console.log("pizza added")
  };

  return (
    <div className="flex min-h-screen">
      {/* Sidebar on the left */}
      <Sidebar />

      {/* Main Content on the right */}
      <div className="flex-1 p-10 bg-gray-100">
        <h1 className="text-2xl font-bold mb-8">➕ Add New Pizza</h1>

        <form
          onSubmit={submitForm}
          className="bg-white shadow-lg rounded-lg p-8 w-full max-w-2xl"
        >
          {/* Pizza Name */}
          <div className="mb-5">
            <label className="block text-gray-700 font-medium mb-2">
              Pizza Name
            </label>
            <input
              onChange={(e) => setname(e.target.value)}
              value={name}
              type="text"
              placeholder="Enter pizza name"
              className="w-full border p-3 rounded-md focus:outline-none focus:ring-2 focus:ring-yellow-400"
            />
          </div>

          {/* Description */}
          <div className="mb-5">
            <label className="block text-gray-700 font-medium mb-2">
              Description
            </label>
            <textarea
              value={description}
              onChange={(e) => setdiscription(e.target.value)}
              placeholder="Enter pizza description"
              className="w-full border p-3 rounded-md focus:outline-none focus:ring-2 focus:ring-yellow-400"
              rows="3"
            ></textarea>
          </div>

          {/* Category */}
          <div className="mb-5">
            <label className="block text-gray-700 font-medium mb-2">
              Category
            </label>
            <select
              value={category}
              onChange={(e) => setcategory(e.target.value)}
              className="w-full border p-3 rounded-md focus:outline-none focus:ring-2 focus:ring-yellow-400"
            >
              <option value="">Select Category</option>
              <option value="veg">Veg</option>
              <option value="nonveg">Non-Veg</option>
            </select>
          </div>

          {/* Prices */}
          <div className="grid grid-cols-3 gap-5 mb-5">
            <div>
              <label className="block text-gray-700 font-medium mb-2">
                Small Price
              </label>
              <input
                value={smallPrice}
                onChange={(e) => setsmallPrice(e.target.value)}
                type="number"
                placeholder="₹"
                className="w-full border p-3 rounded-md focus:outline-none focus:ring-2 focus:ring-yellow-400"
              />
            </div>
            <div>
              <label className="block text-gray-700 font-medium mb-2">
                Medium Price
              </label>
              <input
                onChange={(e) => setmediumPrice(e.target.value)}
                value={mediumPrice}
                type="number"
                placeholder="₹"
                className="w-full border p-3 rounded-md focus:outline-none focus:ring-2 focus:ring-yellow-400"
              />
            </div>
            <div>
              <label className="block text-gray-700 font-medium mb-2">
                Large Price
              </label>
              <input
                value={largePrice}
                onChange={(e) => setlargePrice(e.target.value)}
                type="number"
                placeholder="₹"
                className="w-full border p-3 rounded-md focus:outline-none focus:ring-2 focus:ring-yellow-400"
              />
            </div>
          </div>

          {/* Image URL */}
          <div className="mb-5">
            <label className="block text-gray-700 font-medium mb-2">
              Image URL
            </label>
            <input
              value={image}
              onChange={(e) => setimage(e.target.value)}
              type="text"
              placeholder="Enter image URL"
              className="w-full border p-3 rounded-md focus:outline-none focus:ring-2 focus:ring-yellow-400"
            />
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="bg-yellow-500 hover:bg-yellow-600 text-white font-semibold px-6 py-3 rounded-md transition"
          >
            Add Pizza
          </button>
        </form>
      </div>
    </div>
  );
};

export default AddNewPizza;
