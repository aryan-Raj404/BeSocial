import React from "react";
import { Link, useNavigate } from "react-router-dom";
import MenuItems from "./MenuItems";
import { assets, dummyUserData } from "../assets/assets";
import { CirclePlus, LogOut } from "lucide-react";
import { useClerk, UserButton } from "@clerk/clerk-react";

const Sidebar = ({ sidebarOpen, setSidebarOpen }) => {
  const navigate = useNavigate();
  const user = dummyUserData;
  const { signOut } = useClerk();

  return (
    <div
      className={`
    w-64 xl:w-72
    bg-white border-r border-gray-200
    flex flex-col justify-between items-center
    fixed sm:static top-0 bottom-0 left-0
    h-full sm:h-screen
    z-40
    transform transition-transform duration-300 ease-in-out
    ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}
    sm:translate-x-0
  `}
    >
      {/* Top */}
      <div className="w-full">
        <img
          onClick={() => navigate("/")}
          src={assets.logo}
          className="w-28 ml-6 my-4 cursor-pointer"
          alt=""
        />

        <hr className="border-gray-200 mb-6" />

        <MenuItems setSidebarOpen={setSidebarOpen} />

        <Link
          to="/create-post"
          className="
            flex items-center justify-center gap-2
            py-2.5 mt-6 mx-6
            rounded-lg
            bg-linear-to-r from-indigo-500 to-purple-600
            hover:from-indigo-600 hover:to-purple-700
            active:scale-95 transition
            text-sm font-medium text-white
            cursor-pointer
          "
        >
          <CirclePlus className="w-5 h-5" />
          Create Post
        </Link>
      </div>

      {/* Bottom user section */}
      <div className="w-full border-t border-gray-200 px-6 py-4 flex items-center justify-between">
        <div className="flex gap-3 items-center cursor-pointer">
          <UserButton />
          <div className="leading-tight">
            <h1 className="text-sm font-medium text-gray-800">
              {user.full_name}
            </h1>
            <p className="text-xs text-gray-500">@{user.username}</p>
          </div>
        </div>

        <LogOut
          onClick={signOut}
          className="
            w-5 h-5
            text-gray-400
            hover:text-gray-700
            transition
            cursor-pointer
          "
        />
      </div>
    </div>
  );
};

export default Sidebar;
