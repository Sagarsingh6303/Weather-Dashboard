import { useState } from "react";
import axios from "axios";
import "./index.css";

function App() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const getWeather = async () => {
    if (!city.trim()) {
      alert("Please enter a city name");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const response = await axios.get(
        `https://weather-dashboard-jgqz.onrender.com/api/weather?city=${city}`
      );

      setWeather(response.data);
      setError("");
    } catch (error) {
      setWeather(null);

      if (error.response?.data?.message === "city not found") {
        setError("City not found. Please check the spelling and try again.");
      } else {
        setError("Something went wrong. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container">
      <h1>🌤 Weather Dashboard</h1>

      <div className="search-box">
        <input
          type="text"
          placeholder="Enter city..."
          value={city}
          onChange={(e) => {
            setCity(e.target.value);
            setError("");
          }}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              getWeather();
            }
          }}
        />

        <button onClick={getWeather} disabled={loading}>
          {loading ? "Searching..." : "Search"}
        </button>
      </div>

      {error && <div className="error-message">{error}</div>}

      {weather ? (
        <div className="weather-card">
          <h2>
            {weather.city}, {weather.country}
          </h2>

          <img
            src={`https://openweathermap.org/img/wn/${weather.icon}@4x.png`}
            alt="Weather Icon"
          />

          <h1>{Math.round(weather.temperature)}°C</h1>

          <p className="description">{weather.description}</p>

          <div className="details">
            <div className="detail">
              <span>💧 Humidity</span>
              <strong>{weather.humidity}%</strong>
            </div>

            <div className="detail">
              <span>🌬 Wind Speed</span>
              <strong>{weather.windSpeed} m/s</strong>
            </div>

            <div className="detail">
              <span>🌍 Country</span>
              <strong>{weather.country}</strong>
            </div>
          </div>
        </div>
      ) : (
        <div className="welcome-card">
          <img
            src="https://openweathermap.org/img/wn/01d@4x.png"
            alt="Weather"
          />

          <h2>Welcome!</h2>

          <p>
            Search for any city to get
            <br />
            real-time weather updates.
          </p>

          <p className="welcome-text">
            Enter a city above and click <strong>Search</strong>
          </p>
        </div>
      )}
    </div>
  );
}

export default App;