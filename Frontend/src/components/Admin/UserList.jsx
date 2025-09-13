import React from "react";
import Sidebar from "./Sidebar";

const UserList = () => {
  return (
    <div className="flex min-h-screen">
      {/* Sidebar on the left */}
      <Sidebar />

      {/* Main Content on the right */}
      <div className="flex-1 p-10 bg-gray-100">
        <h1 className="text-2xl font-bold mb-5">👤 User List</h1>
     
      </div>
    </div>
  );
};

export default UserList;

