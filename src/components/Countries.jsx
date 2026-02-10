import React from "react";
import { Link } from "react-router-dom";

const Countries = ({ allCountries }) => {
  return (
    <div className=" grid lg:grid-cols-4 gap-15 lg:px-20 lg:py-12.5 lg:w-full  lg:mx-0 mx-8 bg-body ">
      {/* Card */}
      {allCountries.map((country) => {
        return (
          <Link
            to={`/details/${encodeURIComponent(country.name)}`}
            key={country.name}
            state={{ country }}
          >
            <div className="bg-element">
              <img
                src={country.flags.png}
                alt=""
                className="lg:w-68 w-150 lg:h-40.75 rounded-t-md"
              />
              <div className="text-color px-4.25 pt-6.25 pb-6.25 flex flex-col gap-3.25 items-start">
                <h3 className="text-[18px] ">{country.name}</h3>
                <div className=" text-[14px] ">
                  <p>Population: {country.population.toLocaleString()}</p>
                  <p>Region: {country.region} </p>
                  <p>Capital: {country.capital} </p>
                </div>
              </div>
            </div>
          </Link>
        );
      })}
    </div>
  );
};

export default Countries;
