import React from "react";
import { IoMdSearch } from "react-icons/io";

const SearchBar = ({search}) => {
  return (
    <div className="relative text-color ">
      <input
      onChange={(e)=>{
        search(e.target.value.trim().toLowerCase())
      }}
        type="text"
        placeholder="Search for a country.."
        className="bg-element py-3 ps-16 pe-3 w-full lg:w-[450px] text-color rounded-md shadow-sm placeholder:text-[14px] focus:outline
         "
      />
      <IoMdSearch className="absolute top-3 left-5 text-2xl " />
    </div>
  );
};

export default SearchBar;
