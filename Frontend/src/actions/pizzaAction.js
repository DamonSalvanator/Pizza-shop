
import Swal from 'sweetalert2'
import axios from 'axios'

export const getAllPizzas = () => async (dispatch) => {
  dispatch({ type: 'GET_PIZZAS_REQUEST' })

  try {
    const res = await axios.get("http://localhost:8080/api/pizzas/getAllPizzas")
    console.log("API Response:", res.data)

    // 👇 If your backend returns { pizzas: [...] }
    // dispatch({ type: 'GET_PIZZAS_SUCCESS', payload: res.data.pizzas })

    // 👇 If your backend returns [ ... ]
    dispatch({ type: 'GET_PIZZAS_SUCCESS', payload: res.data })

  } catch (error) {
    dispatch({ type: 'GET_PIZZAS_FAIL', payload: error.message })
  }
}


export const addPizzas = (pizza) => async (dispatch) => {
  dispatch({ type: 'ADD_PIZZAS_REQUEST' })

  try {
    const res = await axios.post("http://localhost:8080/api/pizzas/addpizza",{pizza})
    console.log("API Response:", res.data)

    dispatch({ type: 'ADD_PIZZAS_SUCCESS', payload: res.data })

  } catch (error) {
    dispatch({ type: 'ADD_PIZZAS_FAIL', payload: error.message })
  }
}

export const getPizzaById = (pizzaId) => async (dispatch) => {
  dispatch({ type: 'GET_PIZZABYID_REQUEST' })

  try {
    const res = await axios.post("http://localhost:8080/api/pizzas/getpizzabyid",{pizzaId})
    console.log("API Response:", res.data)

    dispatch({ type: 'GET_PIZZABYID_SUCCESS', payload: res.data })

  } catch (error) {
    dispatch({ type: 'GET_PIZZABYID_FAIL', payload: error.message })
  }
}


export const updatePizza = (updatedpizza) => async (dispatch) => {
  dispatch({ type: 'UPDATE_PIZZABYID_REQUEST' })

  try {
    const res = await axios.post("http://localhost:8080/api/pizzas/updatepizza",updatedpizza)
    console.log("API Response:", res.data)
    window.location.href='/admin'

    dispatch({ type: 'UPDATE_PIZZABYID_SUCCESS', payload: res.data })

  } catch (error) {
    dispatch({ type: 'UPDATE_PIZZABYID_FAIL', payload: error.message })
  }
}



export const deletePizza=(pizzaId)=>async(dispatch)=>{
  try{
    const res=await axios.post("http://localhost:8080/api/pizzas/deletepizza",{pizzaId})
      Swal.fire("DO you want to DELETE!");
    
  }
  catch(error){
      Swal.fire("Error!");

    console.log(error)

  }
}




export const filterPizza = (search, category) => async (dispatch) => {
  dispatch({ type: "GET_PIZZA_REQUEST" });

  let filteredPizzas;
  try {
    const res = await axios.get("http://localhost:8080/api/pizzas/getAllPizzas"); // use proxy OR correct port

    // 🔍 Search filter
    if (search) {
      filteredPizzas = res.data.filter((pizza) =>
        pizza.name.toLowerCase().includes(search)
      );
    }

    // 🍕 Category filter
    if (category && category !== "all") {
      filteredPizzas = filteredPizzas.filter(
        (pizza) => pizza.category.toLowerCase() === category.toLowerCase()
      );
    }

    dispatch({ type: "GET_PIZZA_SUCCESS", payload: filteredPizzas });
  } catch (error) {
    dispatch({ type: "GET_PIZZA_FAIL", payload: error });
  }
};
