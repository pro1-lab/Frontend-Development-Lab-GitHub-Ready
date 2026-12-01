import { useState } from "react";

export default function App() {
  const [city, setCity] = useState("Bengaluru");
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function getWeather(event) {
    event.preventDefault();
    const searchCity = city.trim();
    if (!searchCity) {
      setError("Please enter a city name.");
      return;
    }

    setLoading(true);
    setError("");
    setWeather(null);

    try {
      const geoResponse = await fetch(
        `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(searchCity)}&count=1&language=en&format=json`
      );
      if (!geoResponse.ok) throw new Error("Location search failed.");

      const geoData = await geoResponse.json();
      const place = geoData.results?.[0];
      if (!place) throw new Error("City not found. Check the spelling and try again.");

      const weatherResponse = await fetch(
        `https://api.open-meteo.com/v1/forecast?latitude=${place.latitude}&longitude=${place.longitude}&current=temperature_2m,relative_humidity_2m,wind_speed_10m`
      );
      if (!weatherResponse.ok) throw new Error("Weather service is unavailable.");

      const weatherData = await weatherResponse.json();
      if (!weatherData.current) throw new Error("Current weather data is unavailable.");

      setWeather({
        name: place.name,
        country: place.country,
        temperature: weatherData.current.temperature_2m,
        humidity: weatherData.current.relative_humidity_2m,
        windSpeed: weatherData.current.wind_speed_10m,
        time: weatherData.current.time
      });
    } catch (err) {
      setError(err.message || "Unable to fetch weather.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="page">
      <section className="weather-card">
        <div className="brand">☁ WeatherNow</div>
        <p className="eyebrow">LIVE WEATHER LOOKUP</p>
        <h1>Weather Dashboard</h1>
        <p className="subtitle">Find current weather conditions for any supported city.</p>

        <form onSubmit={getWeather}>
          <label htmlFor="city">City name</label>
          <div className="search-row">
            <input
              id="city"
              value={city}
              onChange={(event) => setCity(event.target.value)}
              placeholder="Enter city name"
              required
            />
            <button type="submit" disabled={loading}>
              {loading ? "Loading..." : "Search"}
            </button>
          </div>
        </form>

        {loading && <p className="loading" role="status">Fetching weather information...</p>}
        {error && <p className="error" role="alert">{error}</p>}

        {weather && (
          <section className="weather-result" aria-live="polite">
            <div className="location">
              <div><p className="eyebrow">CURRENT CONDITIONS</p><h2>{weather.name}, {weather.country}</h2></div>
              <span className="weather-icon">☀️</span>
            </div>
            <p className="temperature">{weather.temperature}<span>°C</span></p>
            <div className="metrics">
              <article><span>Humidity</span><strong>{weather.humidity}%</strong></article>
              <article><span>Wind Speed</span><strong>{weather.windSpeed} km/h</strong></article>
            </div>
            <p className="updated">Updated: {weather.time}</p>
          </section>
        )}
        <p className="credit">Weather data provided by Open-Meteo</p>
      </section>
    </main>
  );
}
