import React, { useEffect } from "react";
// import AllPizza from "../pizza-data.js";
import { useDispatch, useSelector } from "react-redux";
import Pizza from "../components/Pizza.jsx";
import { getAllPizzas } from "../actions/pizzaAction.js";
import Spinner from "./Spinner.jsx";
import Filter from "../components/Filter.jsx";

const Homescreen = () => {
  const dispatch = useDispatch();

  const pizzaState = useSelector((state) => state.getAllPizzaReducer);

  const { loading, pizzas, error } = pizzaState;
  
  useEffect(() => {
    dispatch(getAllPizzas());
  }, [dispatch]);

  return (
    <>
    <Filter></Filter>
      <div className="flex flex-row m-20 flex-wrap gap-15">
        {loading ? (
          <Spinner />
        ) : error ? (
          <h1> Error while Featching</h1>
        ) : (
          pizzas.map((pizza) => (
            <div key={pizza.name}>
              <Pizza pizza={pizza} />
            </div>
          ))

          
        )}
      </div>
    </>
  );
};
export default Homescreen;
