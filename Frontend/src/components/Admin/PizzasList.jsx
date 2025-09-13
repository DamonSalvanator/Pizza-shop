import React, { useEffect } from "react";
import Sidebar from "./Sidebar";
import { useSelector, useDispatch } from "react-redux";
import { getAllPizzas ,deletePizza } from "../../actions/pizzaAction";
import Spinner from "../../screens/Spinner";
import { MdDelete, MdEdit } from "react-icons/md";
import { Link } from "react-router-dom";

const PizzasList = () => {
  const dispatch = useDispatch();

  const pizzaState = useSelector((state) => state.getAllPizzaReducer);
  const { loading, pizzas, error } = pizzaState;

  useEffect(() => {
    dispatch(getAllPizzas());
  }, [dispatch]);

  return (
    <div className="flex min-h-screen bg-gray-100">
      {/* Sidebar */}
      <Sidebar />

      {/* Main Content */}
      <div className="flex-1 p-8">
        <h1 className="text-3xl font-bold mb-6 text-gray-800">🍕 Pizza List</h1>

        {loading ? (
          <Spinner />
        ) : error ? (
          <h1 className="text-red-600 text-lg font-semibold">
            ❌ Error while fetching pizzas
          </h1>
        ) : (
          <div className="overflow-x-auto bg-white shadow-lg rounded-lg">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-gray-800 text-white">
                  <th className="p-3">Name</th>
                  <th className="p-3">Category</th>
                  <th className="p-3">Prices</th>
                  <th className="p-3">Image</th>
                  <th className="p-3 text-center">Actions</th>
                </tr>
              </thead>
              <tbody>
                {pizzas.map((pizza, index) => (
                  <tr
                    key={pizza._id}
                    className={`${
                      index % 2 === 0 ? "bg-gray-50" : "bg-white"
                    } hover:bg-gray-100 transition`}
                  >
                    <td className="p-3 font-semibold text-gray-700">
                      {pizza.name}
                    </td>
                    <td className="p-3 capitalize text-gray-600">
                      {pizza.category}
                    </td>
                    <td className="p-3 text-sm text-gray-600">
                      {pizza.prices &&
                        pizza.prices.map((priceObj, idx) => (
                          <div key={idx}>
                            <span className="font-medium">S:</span> ₹
                            {priceObj.small} |{" "}
                            <span className="font-medium">M:</span> ₹
                            {priceObj.medium} |{" "}
                            <span className="font-medium">L:</span> ₹
                            {priceObj.large}
                          </div>
                        ))}
                    </td>
                    <td className="p-3">
                      <img
                        src={pizza.image}
                        alt={pizza.name}
                        className="h-16 w-20 object-cover rounded-md shadow"
                      />
                    </td>
                    <td className="p-3 flex items-center justify-center gap-3">
                      <button className="p-2 bg-blue-500 hover:bg-blue-600 text-white cursor-pointer rounded-md shadow transition">
                        <Link to={`/editpizza/${pizza._id}`}>
                        <MdEdit   size={20} />
                        </Link>
                      </button>
                      <button className="p-2 bg-red-500 hover:bg-red-600 cursor-pointer text-white rounded-md shadow transition">
                        
                        <MdDelete onClick={()=>dispatch(deletePizza(pizza._id))}  size={20} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default PizzasList;
