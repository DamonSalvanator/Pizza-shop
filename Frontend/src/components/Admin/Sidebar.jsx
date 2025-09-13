import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import { Pizza, ShoppingBag, Users, PlusCircle } from "lucide-react";
import { useSelector,useDispatch } from "react-redux";

const Sidebar = () => {
 
  const userState=useSelector(state=> state.loginUserReducer)
  const {currentUser}=userState

  useEffect(()=>{
   if(localStorage.getItem('currentUser')=== null || !currentUser.isAdmin){
    window.location.href='/';
   }
  },[])
  return (
    <div className="w-64 h-100% bg-gray-900 text-white p-5 flex flex-col">
      <h1 className="text-2xl font-bold mb-8">🍕 Admin Panel</h1>

      <nav className="flex flex-col gap-4">
        <Link to="/allpizzas" className="flex items-center gap-2 hover:text-yellow-400">
          <Pizza size={18} /> Pizzas List
        </Link>
        <Link to="/orders" className="flex items-center gap-2 hover:text-yellow-400">
          <ShoppingBag size={18} /> Orders
        </Link>
        <Link to="/userlist" className="flex items-center gap-2 hover:text-yellow-400">
          <Users size={18} /> UsersList
        </Link>
        <Link to="/addpizza" className="flex items-center gap-2 hover:text-yellow-400">
          <PlusCircle size={18} /> Add Pizza
        </Link>
      </nav>
    </div>
  );
};

export default Sidebar;