import React, { useEffect, useState } from "react";
import "./App.css";

const Weather = () => {
  const [weather, setWeather] = useState(null);
  const [input, setInput] = useState("Nepal");

  useEffect(() => {
    const fetchWeather = async () => {
      if (input == "" || input.length <= 2) {
        alert("No city or country found. Please enter a valid location.");
        return;
      }
      //github.com/MOHITJOSHI2/weather-App.git
      https: try {
        const res = await fetch(
          `http://api.weatherapi.com/v1/current.json?key=${
            import.meta.env.VITE_API_KEY
          }&q=${input}`
        );
        const data = await res.json();

        if (data.error) {
          alert("No city or country found. Please enter a valid location.");
          setWeather(null); // Clear previous weather if any
          return;
        }

        setWeather(data);
      } catch (error) {
        console.error("Failed to fetch weather:", error);
        alert("Something went wrong while fetching weather data.");
      }
    };

    fetchWeather();
  }, [input]);

  return (
    <>
      <div
        className="mx-auto text-center mt-10 w-[90%] max-w-[450px] 
                bg-white shadow-lg p-6 rounded-xl border border-gray-200"
      >
        {/* Search Bar */}
        <div className="grid grid-cols-[1fr_55px] gap-3">
          <input
            className="border border-gray-300 rounded-md px-3 py-2 text-black 
                 focus:outline-none focus:ring-2 focus:ring-blue-400"
            type="text"
            placeholder="Search"
            id="input"
          />

          <button
            className="text-xl bg-blue-500 hover:bg-blue-600 text-white 
                 rounded-md active:scale-105 transition"
            onClick={() => setInput(document.getElementById("input").value)}
          >
            🔍
          </button>
        </div>

        {/* Weather Display */}
        {weather && weather.current && weather.location ? (
          <>
            <div className="flex flex-col items-center mt-10">
              <p className="text-5xl font-extrabold">
                {weather.current.temp_c}°C
              </p>

              <img
                src={weather.current.condition.icon}
                alt="weather icon"
                className="w-[80px] mt-2"
              />

              <p className="text-xl font-semibold mt-3">
                {weather.location.country}, {weather.location.name}
              </p>

              <p className="opacity-90 mt-1">
                {weather.current.condition.text}
              </p>

              <p className="mt-1">Humidity: {weather.current.humidity}%</p>
            </div>

            <div className="flex justify-between mt-8 text-sm opacity-80">
              <p>Lat: {weather.location.lat}</p>
              <p>Lon: {weather.location.lon}</p>
            </div>
          </>
        ) : (
          <p className="text-center mt-10 text-lg">Loading weather...</p>
        )}
      </div>
    </>
  );
};

export default Weather;
