import React, { useState } from "react";
import Sidebar from "../components/Sidebar";
import { Outlet } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { dummyUserData } from "../assets/assets";
import Loading from "../components/Loading";

const Layout = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const user = dummyUserData;

  return user ? (
    <div className="w-full min-h-screen flex flex-col lg:flex-row bg-slate-50">
      {/* Sidebar */}
      <Sidebar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />

      {/* Main content */}
      <div className="flex-1 w-full overflow-x-hidden">
        <Outlet />
      </div>

      {/* Mobile menu toggle */}
      {sidebarOpen ? (
        <X
          className="fixed top-4 right-4 z-50
                     w-10 h-10 p-2
                     bg-white rounded-md shadow
                     text-gray-600 cursor-pointer
                     sm:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      ) : (
        <Menu
          className="fixed top-4 right-4 z-50
                     w-10 h-10 p-2
                     bg-white rounded-md shadow
                     text-gray-600 cursor-pointer
                     sm:hidden"
          onClick={() => setSidebarOpen(true)}
        />
      )}
    </div>
  ) : (
    <Loading />
  );
};

export default Layout;
