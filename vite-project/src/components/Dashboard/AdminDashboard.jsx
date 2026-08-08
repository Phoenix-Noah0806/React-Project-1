import React from "react";
import Header from "../others/Header.jsx";
const AdminDashboard = () => {
  return (
    <div className="w-full h-screen p-10">
      <Header />
      <div>
        <form className="flex  items-start bg-transparent justify-between mt-5">
          <div className="flex flex-col items-start justify-between w-[50%] gap-5 ">
            <div className="w-full flex flex-col gap-3">
              <h3>Admin Panel</h3>
              <div>
                <h3>Task Title</h3>
                <input
                  className="w-full bg-transparent border border-gray-400 rounded-md"
                  type="text"
                  placeholder="Task Title"
                ></input>
              </div>
              <div className="w-full ">
                <h3>Date</h3>
                <input
                  type="date"
                  className="bg-transparent border border-gray-400 w-full rounded-md"
                ></input>
              </div>
              <div className="w-full">
                <h3> Assign To</h3>
                <input
                  type="text"
                  className="bg-transparent border border-gray-400 rounded-md  w-full"
                  placeholder="Assign to"
                ></input>
              </div>
              <div className="w-full">
                <h3>Category</h3>
                <input
                  type="text"
                  className="bg-transparent border border-gray-400 w-full rounded-md "
                  placeholder="Category"
                ></input>
              </div>
            </div>
          </div>
          <div className="flex flex-col gap-2">
            <div className="flex flex-col gap-2">
              <h3>Task Description</h3>
              <textarea
                className="w-[400px] h-[200px] border border-gray-400 bg-transparent rounded-md"
                placeholder="Task Description"
              ></textarea>
            </div>
            <button className="bg-emerald-600 w-full h-[40px] rounded-md">
              Create Task
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AdminDashboard;
