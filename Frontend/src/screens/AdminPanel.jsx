// import React ,{useEffect} from "react";
// import { Link } from "react-router-dom";
// import { Pizza, ShoppingBag, Users, PlusCircle } from "lucide-react";
// import Sidebar from "../components/Admin/Sidebar";
// import { useSelector,useDispatch } from "react-redux";

// const AdminPanel = () => {

//     const userState=useSelector(state=> state.loginUserReducer)
//   const {currentUser}=userState

//   useEffect(()=>{
//    if(localStorage.getItem('currentUser')=== null || !currentUser.isAdmin){
//     window.location.href='/';
//    }
//   },[])
//   return (
//       <div>
//      <Sidebar></Sidebar>
//     </div>
//   );
// };

// export default AdminPanel;



import React, { useEffect } from "react";
import { useSelector } from "react-redux";
import Sidebar from "../components/Admin/Sidebar";

const AdminPanel = () => {
  const userState = useSelector((state) => state.loginUserReducer);
  const { currentUser } = userState;

  useEffect(() => {
    if (
      localStorage.getItem("currentUser") === null ||
      !currentUser?.isAdmin
    ) {
      window.location.href = "/";
    }
  }, [currentUser]);

  return (
    <div className="flex h-screen bg-gray-100">
      {/* Sidebar */}
      <div className="w-64 bg-gray-900 text-white shadow-lg">
        <Sidebar />
      </div>

      {/* Main Content */}
      <div className="flex-1 p-6 overflow-y-auto">
        {/* Header */}
        <div className="mb-6 flex items-center justify-between">
          <h1 className="text-2xl font-bold text-gray-800">
            Admin Dashboard 🍕
          </h1>
          <div className="flex items-center space-x-3">
            <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-medium">
              {currentUser?.name || "Admin"}
            </span>
          </div>
        </div>

      

        {/* Placeholder for Pages */}
        <div className="mt-8 bg-white p-6 rounded-2xl shadow">
          <h2 className="text-xl font-semibold text-gray-800 mb-4">
            Welcome to the Pizza Admin Panel 🍕
          </h2>
          <p className="text-gray-600">
            Select an option from the sidebar to manage users, pizzas, or orders.
          </p>
        </div>
      </div>
    </div>
  );
};

export default AdminPanel;
