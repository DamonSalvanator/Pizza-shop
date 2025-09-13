export const addToCart = (pizza, Quantity, varient) => (dispatch, getState) => {
  let cartItem = {
    name: pizza.name,
    _id: pizza._id,
    image: pizza.image,
    varient: varient,
    Quantity: Number(Quantity),
    prices: pizza.prices,
    price: pizza.prices[0][varient] * Quantity,
  };

  if (cartItem.Quantity > 10) {
    alert("you can only add 10 ! pizzas")
  }

  else if (cartItem.Quantity < 1) {
    dispatch({ type: "DELETE_FROM_CART", payload: pizza })
  }
  else {
    dispatch({ type: "ADD_TO_CART", payload: cartItem });

    // ✅ use cartItems (plural)
    localStorage.setItem(
      "cartItems",
      JSON.stringify(getState().cartReducer.cartItems)
    );

  }

};




export const deleteFormCart = (pizza) => (dispatch, getState) => {
  dispatch({ type: "DELETE_FROM_CART", payload: pizza })
  const cartItems = getState().cartReducer.cartItems;
  localStorage.setItem('cartItems',JSON.stringify(cartItems));
}

