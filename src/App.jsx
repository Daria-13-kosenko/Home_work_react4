import React, { useState } from "react";
import CityCard from "./components/CityCard";
import CitySelector from "./components/CitySelector";
import citiesData from "./components/citiesData";
import MathQuiz from "./components/MathQuiz";
import "./App.css";

function App() {
  const [selectedCity, setSelectedCity] = useState(null);
  const handleSelectCity = (cityName) => {
    const city = citiesData.find((c) => c.name === cityName);
    setSelectedCity(city);
  };

  return (
    <>
      <div className="App">
        <CitySelector cities={citiesData} onSelectCity={handleSelectCity} />
        <CityCard city={selectedCity} />
        <div className="app">
          <MathQuiz />
        </div>
      </div>
    </>
  );
}

export default App;
