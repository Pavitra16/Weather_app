import { useState } from "react";
import SearchBox from "./components/SearchBox";
import WeatherCard from "./components/WeatherCard";
import ErrorMessage from "./components/ErrorMessage";

const API_KEY = "c7d12e4abbcdcea1dc25fa1fefc2a82a"; // replace with your OpenWeatherMap key

function App() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState("");

  const fetchWeather = async () => {
    if (!city.trim()) return;
    try {
      const res = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
      );
      
      
      const data = await res.json();

      if (data.cod !== 200) {
        setError("City not found!");
        setWeather(null);
      } else {
        setWeather(data);
        setError("");
      }
    } catch {
      setError("Something went wrong!");
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-sky-400 via-blue-500 to-indigo-600 text-white p-6">
      <div className="bg-white/20 backdrop-blur-md p-6 rounded-2xl shadow-lg w-full max-w-md text-center">
        <h1 className="text-3xl font-bold mb-4">🌤 Weather App</h1>

        <SearchBox
          city={city}
          setCity={setCity}
          onSearch={fetchWeather}
        />

        {error && <ErrorMessage message={error} />}

        {weather && <WeatherCard weather={weather} />}
      </div>

      
    </div>
  );
}

export default App;
