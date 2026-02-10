import React, { useState } from "react";
import { IoIosArrowDown } from "react-icons/io";

const DropDown = ({ regionFn }) => {
  const [arrowClicked, setArrowClicked] = useState(false);
  const regions = ["Africa", "Americas", "Asia", "Europe", "Oceania", "..."];

  const [pickedRegion, setPickedRegion] = useState("Filter by Region");

  return (
    <div
      onClick={() => {
        setArrowClicked(!arrowClicked);
      }}
      className="text-color relative rounded-md "
    >
      <div className="bg-element flex items-center w-50 justify-between py-3 px-5   shadow-sm cursor-pointer rounded-md">
        <p>{pickedRegion}</p>
        <IoIosArrowDown
          className={`transition-transform duration-200 ease-in-out ${
            arrowClicked ? "rotate-180" : "rotate-0"
          }`}
        />
      </div>
      {/* ================== */}
      {arrowClicked && (
        <div className="text-color bg-element cursor-pointer absolute top-13 w-50 rounded-md px-5 py-3 flex flex-col gap-2 shadow-md font-light ">
          {regions.map((region) => {
            return (
              <p
                key={region}
                onClick={() => {
                  setPickedRegion(
                    region === "..." ? "Filter by Region" : region,
                  );
                  regionFn(region);
                }}
              >
                {region}
              </p>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default DropDown;
