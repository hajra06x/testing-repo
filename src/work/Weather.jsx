import { useState, useCallback } from "react";
import "./Weather.css";

export default function Weather() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false); // New: for loading state


  const apiKey = import.meta.env.VITE_APP_APIKEY;

  console.log("API Key loaded:", apiKey);

  
  const fetchWeather = useCallback(async () => {
    // 1. Basic validation
    if (!city.trim()) {
      setError("Please enter a city");
      setWeather(null);
      return;
    }

    setIsLoading(true); // Start loading
    setError(""); // Clear previous errors
    setWeather(null); // Clear previous weather

    try {
      const apiUrl = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(
        city
      )}&appid=${apiKey}&units=metric`;

      const res = await fetch(apiUrl);
      const data = await res.json();

      if (data.cod === 200) { // Check for successful status code (OpenWeatherMap uses 200 for success)
        setWeather(data);
      } else {
        // Handle API-specific errors (e.g., 404 for 'City not found')
        setError(data.message || "City not found or API error.");
      }
    } catch (err) {
      console.error("Fetch Error:", err);
      setError("Failed to fetch weather data. Check your connection.");
    } finally {
      setIsLoading(false); // Stop loading regardless of success or failure
    }
  }, [city, apiKey]); // Dependencies for useCallback

  // Handle form submission (for the button and "Enter" key)
  const handleSubmit = (e) => {
    e.preventDefault(); // Prevent default form refresh
    fetchWeather();
  };

  return (
    // Assuming 'page-wrapper' and 'page-container' exist for centering/layout
    <div className="page-wrapper">
      <div className="page-container">
        <div className="weather-container">
          <h1 className="weather-title">Weather App</h1>

          {/* Use a form for better semantics and submission handling */}
          <form onSubmit={handleSubmit}>
            <input
              type="text"
              placeholder="Enter city"
              className="weather-input"
              value={city}
              onChange={(e) => setCity(e.target.value)}
              // onKeyDown handling is removed since the form handles "Enter"
              disabled={isLoading}
            />
            <button 
              className="weather-btn" 
              type="submit" // Type submit triggers the form's onSubmit
              disabled={isLoading} // Disable button while loading
            >
              {isLoading ? "Loading..." : "Get Weather"}
            </button>
          </form>

          {/* Error Display */}
          {error && <p className="weather-error">{error}</p>}

          {/* Result Display */}
          {weather && (
            <div className="weather-result">
              <h2>
                {weather.name}, {weather.sys.country}
              </h2>
              {/* Added a dynamic image for the weather icon */}
              <img
                src={`https://openweathermap.org/img/w/${weather.weather[0].icon}.png`}
                alt={weather.weather[0].description}
                className="weather-icon"
              />
              <p className="weather-desc">
                **{weather.weather[0].description}**
              </p>
              <p>Temp: **{Math.round(weather.main.temp)}°C**</p>
              <p>Humidity: {weather.main.humidity}%</p>
              <p>Wind: {weather.wind.speed} m/s</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}