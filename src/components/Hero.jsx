import { useState, useEffect } from 'react';
import './Hero.css';

const Hero = ({ onSearch, weather, loading, error }) => {
  const [city, setCity] = useState('');

  const handleSearch = () => {
    if (city) onSearch(city);
  };

  useEffect(() => {
    // Auto detect location
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        async (position) => {
          const { latitude, longitude } = position.coords;
          try {
            const response = await fetch(`https://api.openweathermap.org/data/2.5/weather?lat=${latitude}&lon=${longitude}&appid=${'YOUR_OPENWEATHERMAP_API_KEY'}&units=metric`);
            const data = await response.json();
            setCity(data.name);
            onSearch(data.name);
          } catch (err) {
            onSearch('London'); // Fallback
          }
        },
        () => {
          onSearch('London'); // Fallback if denied
        }
      );
    } else {
      onSearch('London');
    }
  }, []);

  return (
    <section className="hero" id="home">
      <div className="hero-bg"></div>
      <div className="hero-content">
        <h1>Check the Weather</h1>
        <div className="search-bar">
          <input
            type="text"
            placeholder="Enter city name"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
          />
          <button onClick={handleSearch}>Search</button>
        </div>
        {loading && <div className="loading">Loading...</div>}
        {error && <div className="error">{error}</div>}
        {weather && (
          <div className="current-weather">
            <h2>{weather.name}</h2>
            <div className="temp">{Math.round(weather.main.temp)}°C</div>
            <div className="condition">{weather.weather[0].description}</div>
            <div className="icon">{getWeatherIcon(weather.weather[0].main)}</div>
            <button className="cta" onClick={() => document.getElementById('forecast').scrollIntoView()}>Check Forecast</button>
          </div>
        )}
      </div>
    </section>
  );
};

const getWeatherIcon = (condition) => {
  switch (condition.toLowerCase()) {
    case 'clear': return '☀️';
    case 'clouds': return '☁️';
    case 'rain': return '🌧️';
    case 'snow': return '❄️';
    default: return '🌤️';
  }
};

export default Hero;