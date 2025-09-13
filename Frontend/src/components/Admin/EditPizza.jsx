import React, { useEffect, useState } from 'react'
import Sidebar from './Sidebar'
import { useSelector, useDispatch } from 'react-redux'
import { getPizzaById, updatePizza } from '../../actions/pizzaAction'
import { useParams } from 'react-router-dom'

const EditPizza = () => {
  const dispatch = useDispatch();
  const { pizzaId } = useParams();

  // Form states
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [smallPrice, setSmallPrice] = useState("");
  const [mediumPrice, setMediumPrice] = useState("");
  const [largePrice, setLargePrice] = useState("");
  const [image, setImage] = useState("");
  const [category, setCategory] = useState("");

  // Reducer states
  const getPizzaByState = useSelector(state => state.getpizzabyidReducer);
  const { loading, pizza, error } = getPizzaByState;

  const updatePizzaState = useSelector(state => state.updatepizzaByIdReducer);
  const { updateloading,updatesuccess,updateerror } = updatePizzaState;

  // Fetch pizza
  useEffect(() => {
    if (pizza && pizza._id === pizzaId) {
      setName(pizza.name);
      setDescription(pizza.description);
      setSmallPrice(pizza.prices[0].small);
      setMediumPrice(pizza.prices[0].medium);
      setLargePrice(pizza.prices[0].large);
      setImage(pizza.image);
      setCategory(pizza.category);
    } else {
      dispatch(getPizzaById(pizzaId));
    }
  }, [dispatch, pizza, pizzaId]);

  // Submit handler
  const submitHandler = (e) => {
    e.preventDefault();
    const updatedPizza = {
      _id: pizzaId,
      name,
      description,
      image,
      category,
      prices: {
        small: smallPrice,
        medium: mediumPrice,
        large: largePrice,
      },
    };
    dispatch(updatePizza(updatedPizza));
  };

  return (
    <div className="flex min-h-screen">
      {/* Sidebar */}
      <Sidebar />

      {/* Main Content */}
      <div className="flex-1 p-10 bg-gray-100">
        <h1 className="text-2xl font-bold mb-5">🍕 Edit Pizza</h1>

        {/* Messages */}
        {/* {loading && <p className="text-blue-500">Loading pizza...</p>}
        {error && <p className="text-red-500">Error: {error}</p>}
        {updateSuccess && (
          <p className="text-green-600 font-semibold mb-4">
            ✅ Pizza updated successfully!
          </p>
        )} */}

        {/* Form */}
        <form
          onSubmit={submitHandler}
          className="bg-white p-6 rounded-2xl shadow-md space-y-6"
        >
          <div>
            <label className="block font-medium mb-1">Name</label>
            <input
              type="text"
              className="w-full border p-2 rounded"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>

          <div>
            <label className="block font-medium mb-1">Description</label>
            <textarea
              className="w-full border p-2 rounded"
              rows="3"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              required
            ></textarea>
          </div>

          <div className="grid grid-cols-3 gap-4">
            <div>
              <label className="block font-medium mb-1">Small Price</label>
              <input
                type="number"
                className="w-full border p-2 rounded"
                value={smallPrice}
                onChange={(e) => setSmallPrice(e.target.value)}
                required
              />
            </div>
            <div>
              <label className="block font-medium mb-1">Medium Price</label>
              <input
                type="number"
                className="w-full border p-2 rounded"
                value={mediumPrice}
                onChange={(e) => setMediumPrice(e.target.value)}
                required
              />
            </div>
            <div>
              <label className="block font-medium mb-1">Large Price</label>
              <input
                type="number"
                className="w-full border p-2 rounded"
                value={largePrice}
                onChange={(e) => setLargePrice(e.target.value)}
                required
              />
            </div>
          </div>

          <div>
            <label className="block font-medium mb-1">Image URL</label>
            <input
              type="text"
              className="w-full border p-2 rounded"
              value={image}
              onChange={(e) => setImage(e.target.value)}
              required
            />
          </div>

          <div>
            <label className="block font-medium mb-1">Category</label>
            <select
              className="w-full border p-2 rounded"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              required
            >
              <option value="">Select category</option>
              <option value="veg">Veg</option>
              <option value="nonveg">Non-Veg</option>
            </select>
          </div>

          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition"
          >
            Update Pizza
          </button>
        </form>
      </div>
    </div>
  )
}

export default EditPizza
