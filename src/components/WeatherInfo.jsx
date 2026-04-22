import './WeatherInfo.css';

const WeatherInfo = ({ weather }) => {
  if (!weather) return null;

  return (
    <section className="weather-info">
      <h2>Weather Details</h2>
      <div className="cards">
        <div className="card">
          <div className="icon">💧</div>
          <div className="value">{weather.main.humidity}%</div>
          <div className="label">Humidity</div>
        </div>
        <div className="card">
          <div className="icon">💨</div>
          <div className="value">{weather.wind.speed} m/s</div>
          <div className="label">Wind Speed</div>
        </div>
        <div className="card">
          <div className="icon">📊</div>
          <div className="value">{weather.main.pressure} hPa</div>
          <div className="label">Pressure</div>
        </div>
        <div className="card">
          <div className="icon">👁️</div>
          <div className="value">{(weather.visibility / 1000).toFixed(1)} km</div>
          <div className="label">Visibility</div>
        </div>
      </div>
    </section>
  );
};

export default WeatherInfo;