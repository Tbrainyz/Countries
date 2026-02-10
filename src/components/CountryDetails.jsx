import React from "react";
import { FaArrowLeftLong } from "react-icons/fa6";
import { Link, useLocation, useNavigate } from "react-router-dom";

const CountryDetails = () => {
  const navigate = useNavigate();
 

  const location = useLocation();
  const country = location.state?.country;

   const borders = country.borders?country.borders.map((border)=>{
    return <p className="bg-element px-6 py-2 shadow-md">{border} </p>
  }): "No Border Countries";

  return (
    <div className="lg:mt-20 lg:mb-50 mb-20">
      <Link to="/">
        <div className="w-20 h-6 items-center justify-center shadow-lg rounded-sm gap-2 flex mx-8 lg:my-20 mt-8 mb-15 text-xs  bg-element text-color">
          <FaArrowLeftLong />
          <p>Back</p>
        </div>
      </Link>
      {/* ===== */}
      <div className="lg:px-20 px-8 text-color flex flex-col lg:flex-row lg:gap-40 gap-15">
        <img src={country.flags.png} alt="" className="lg:w-137.5 lg:h-80 h-60 bg-element" />
        <div>
          <h2 className="my-6 text-2xl font-bold">{country.name}</h2>
          <div className="flex flex-col lg:flex-row gap-20 mb-15">
            <div>
              <p>Native Name: {country.nativeName} </p>
              <p>Population: {country.population.toLocaleString()}</p>
              <p>Region: {country.region} </p>
              <p>Sub Region: {country.subregion} </p>
              <p>Capital: {country.capital}</p>
            </div>                        
            <div>
              <p>Top Level Domain: {country.topLevelDomain?.join(", ")} </p>
              <p>
                Currencies:{" "}
                {country.currencies?.map((c) => c.name).join(",")}{" "}
              </p>
              <p>
                Languages:{" "}
                {country.languages?.map((l) => l.name).join(", ")}{" "}
              </p>
            </div>
          </div>
          <div className="mt-5 flex flex-col lg:flex-row lg:items-center gap-2 text-[16px]">
            <p>Border Countries: </p>
            <div className="grid lg:grid-cols-4 grid-cols-3 lg:gap-4 gap-2 items-center">{borders}</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CountryDetails;
