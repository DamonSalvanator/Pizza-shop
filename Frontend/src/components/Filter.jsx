

import React, { useState, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { filterPizza } from "../actions/pizzaAction";

const Filter = () => {
  const dispatch = useDispatch();

  const [category, setCategory] = useState("all");
  const [search, setSearch] = useState("");

  

  return (
    <div className="flex flex-wrap items-center gap-4 p-4 bg-gray-100 rounded-lg shadow-md">
      {/* Search */}
      <input
        type="text"
        placeholder="Search pizza..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="border p-2 rounded w-48"
      />

      {/* Category */}
      <select
        value={category}
        onChange={(e) => setCategory(e.target.value)}
        className="border p-2 rounded"
      >
        <option value="all">All</option>
        <option value="veg">veg</option>
        <option value="nonveg">Non-Veg</option>
      </select>

  

      {/* Button */}
      <button onClick={()=>dispatch(filterPizza(search))}
        className="bg-yellow-500 text-white px-4 py-2 rounded hover:bg-yellow-600"
      >
        Apply
      </button>
    </div>
  );
};

export default Filter;
