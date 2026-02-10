import React from "react";
import SearchBar from "../components/SearchBar";
import DropDown from "../components/DropDown";
import Countries from "../components/Countries";

const HomePage = ({ theWorld, searchFn, dropDownFn }) => {
  return (
    <div className="lg:px-20 px-6 bg-body ">
      <div className="flex flex-col lg:flex-row gap-8 lg:justify-between my-12.5 lg:items-center ">
        <SearchBar search ={searchFn} />
        <DropDown regionFn= {dropDownFn} />
      </div>
      <Countries allCountries={theWorld} />
      
    </div>
  );
};

export default HomePage;
