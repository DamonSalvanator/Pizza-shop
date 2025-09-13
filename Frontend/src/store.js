import { createStore, combineReducers, applyMiddleware } from "redux";
import { thunk } from "redux-thunk";
import { composeWithDevTools } from "@redux-devtools/extension";

import { getAllPizzaReducer ,addPizzaReducer, getpizzabyidReducer,updatepizzaByIdReducer} from "./Reducer/pizzaReducer.js";
import { cartReducer } from "./Reducer/cartReducer.js";
import { registerUserReducer } from "./Reducer/userReducer.js";
import { loginUserReducer } from "./Reducer/userReducer.js";
import { placeOrderReducer } from "./Reducer/orderReducer.js";

const rootReducer = combineReducers({
  getAllPizzaReducer: getAllPizzaReducer,
  cartReducer: cartReducer,
  registerUserReducer: registerUserReducer,
  loginUserReducer: loginUserReducer,
  placeOrderReducer:placeOrderReducer,
  addPizzaReducer:addPizzaReducer,
   getpizzabyidReducer :getpizzabyidReducer  ,
   updatepizzaByIdReducer:updatepizzaByIdReducer
});

const currentUser = localStorage.getItem("currentUser")
  ? JSON.parse(localStorage.getItem("currentUser"))
  : null;

let cartItems = [];
try {
  const savedCart = localStorage.getItem("cartItems");
  cartItems =
    savedCart && savedCart !== "undefined" ? JSON.parse(savedCart) : [];
} catch (error) {
  cartItems = [];
}
const initialState = {
  cartReducer: {
    cartItems: cartItems,
  },
  loginUserReducer: {
    currentUser: currentUser,
  },
};
const middleware = [thunk];

const store = createStore(
  rootReducer,
  initialState,
  composeWithDevTools(applyMiddleware(...middleware))
);
export default store;
