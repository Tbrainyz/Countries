import { BrowserRouter, Route, Routes } from "react-router-dom";
import "./App.css";
import HomePage from "./pages/HomePage";
import NavBar from "./components/NavBar";
import CountriesData from "./data.json";
import { useState, useEffect } from "react";
import EachCountry from "./pages/EachCountry";

function App() {
  const [allCountries] = useState(CountriesData);
  const [filteredCountries, setFilteredCountries] = useState([]);

  // DARK MODE STATE
  const [darkMode, setDarkMode] = useState(() => {
    const savedTheme = localStorage.getItem("theme");
    return savedTheme ? JSON.parse(savedTheme) : true;
  });

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
  };

  // APPLY LIGHT MODE CLASS
  useEffect(() => {
    if (darkMode) {
      document.body.classList.remove("light-mode");
    } else {
      document.body.classList.add("light-mode");
    }
    localStorage.setItem("theme", JSON.stringify(darkMode));
  }, [darkMode]);

  // FILTER BY SEARCH
  const filterbySearch = (searched) => {
    const searchedCountry = allCountries.filter((country) => {
      return country.name.trim().toLowerCase().includes(searched);
    });
    setFilteredCountries(searchedCountry);
  };

  // FILTER BY REGION
  const filterbyRegion = (region) => {
    const selectedRegion = allCountries.filter((country) => {
      return country.region === region;
    });
    setFilteredCountries(selectedRegion);
  };

  return (
    <BrowserRouter>
      <NavBar toggleDarkMode={toggleDarkMode} darkMode={darkMode} />

      <Routes>
        <Route
          path="/"
          element={
            <HomePage
              theWorld={
                filteredCountries.length > 0 ? filteredCountries : allCountries
              }
              searchFn={filterbySearch}
              dropDownFn={filterbyRegion}
            />
          }
        />

        <Route
          path="/details/:countryName"
          element={<EachCountry theWorld={allCountries} />}
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
