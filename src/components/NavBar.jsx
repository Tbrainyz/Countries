import React from "react";
import { MdOutlineWbSunny } from "react-icons/md";
import { RiMoonFill } from "react-icons/ri";
import { Link } from "react-router-dom";

const NavBar = ({ toggleDarkMode, darkMode }) => {
  return (
    <div className="bg-element text-color flex justify-between items-center lg:px-20 lg:py-8 p-6 shadow-md">
      <Link to="/">
        <h2 className="font-semibold text-[16px] lg:text-[22px]">
          Where in the world?
        </h2>
      </Link>

      <div
        onClick={toggleDarkMode}
        className="flex gap-2 items-center cursor-pointer"
      >
        {darkMode ? <MdOutlineWbSunny /> : <RiMoonFill/> }
        <p className="font-semibold text-[12px] lg:text-[16px]">
          {darkMode ? "Light Mode" : "Dark Mode"}
        </p>
      </div>
    </div>
  );
};

export default NavBar;