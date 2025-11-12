function WeatherCard({ weather }) {
  return (
    <div className="mt-6 space-y-3">
      {/* ✅ Show city and country name */}
      <h2 className="text-2xl font-bold">
        {weather.name}, {weather.sys.country}
      </h2>

      <p className="capitalize">{weather.weather[0].description}</p>

      <p className="text-4xl font-semibold">
        🌡 {Math.round(weather.main.temp)}°C
      </p>

      <div className="flex justify-around mt-4">
        <div>
          <p className="font-semibold">💧 Humidity</p>
          <p>{weather.main.humidity}%</p>
        </div>
        <div>
          <p className="font-semibold">🌬 Wind</p>
          <p>{weather.wind.speed} m/s</p>
        </div>
      </div>
    </div>
  );
}

export default WeatherCard;
