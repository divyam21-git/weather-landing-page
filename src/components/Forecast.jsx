import './Forecast.css';

const Forecast = ({ forecast }) => {
  if (!forecast) return null;

  return (
    <section className="forecast" id="forecast">
      <h2>5-Day Forecast</h2>
      <div className="forecast-cards">
        {forecast.list.filter((item, index) => index % 8 === 0).slice(0, 5).map((day, index) => (
          <div key={index} className="forecast-card">
            <div className="day">{new Date(day.dt * 1000).toLocaleDateString('en-US', { weekday: 'short' })}</div>
            <div className="icon">{getWeatherIcon(day.weather[0].main)}</div>
            <div className="temp">{Math.round(day.main.temp)}°C</div>
          </div>
        ))}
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

export default Forecast;