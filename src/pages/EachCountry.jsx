import React from "react";
import CountryDetails from "../components/CountryDetails";

const EachCountry = ({theWorld}) => {
  return (
    <div>
      <CountryDetails allCountries={theWorld} />
    </div>
  );
};

export default EachCountry;
