import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import WeatherInfo from './components/WeatherInfo';
import Forecast from './components/Forecast';
import Footer from './components/Footer';
import './App.css';

const API_KEY = 'YOUR_OPENWEATHERMAP_API_KEY'; // Replace with your actual API key from https://openweathermap.org/

function App() {
  const [weather, setWeather] = useState(null);
  const [forecast, setForecast] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [isDark, setIsDark] = useState(false);

  const toggleTheme = () => setIsDark(!isDark);

  const fetchWeather = async (city) => {
    setLoading(true);
    setError('');
    try {
      const response = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`);
      if (!response.ok) throw new Error('City not found');
      const data = await response.json();
      setWeather(data);

      // Fetch forecast
      const forecastRes = await fetch(`https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${API_KEY}&units=metric`);
      const forecastData = await forecastRes.json();
      setForecast(forecastData);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    // Default city on load
    fetchWeather('London');
  }, []);

  return (
    <div className={`app ${isDark ? 'dark' : 'light'}`}>
      <Navbar toggleTheme={toggleTheme} isDark={isDark} />
      <Hero onSearch={fetchWeather} weather={weather} loading={loading} error={error} />
      <WeatherInfo weather={weather} />
      <Forecast forecast={forecast} />
      <Footer />
    </div>
  );
}

export default App;
