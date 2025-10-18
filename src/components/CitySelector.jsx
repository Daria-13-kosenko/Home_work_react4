import React from "react";

function CitySelector({ cities, onSelectCity }) {
  return (
    <div>
      <h2>Choose city:</h2>
      <select onChange={(e) => onSelectCity(e.target.value)}>
        <option value="">--Choose--</option>
        {cities.map((city) => (
          <option key={city.name} value={city.name}>
            {city.name}
          </option>
        ))}
      </select>
    </div>
  );
}

export default CitySelector;
