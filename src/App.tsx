import './index.css'
import React, { useState } from "react";

type WeatherData = {
  name: string;
  main: {
    temp: number;
    humidity: number;
  };
  wind: {
    speed: number;
  };
  weather: {
    main: string;
    icon: string;
    description: string;
  }[];
};

function App() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const apiKey = "cca3e744a6d40b99f2d1ce41f213e377";

  const fetchWeather = async (cityName: string) => {
    try {
      setLoading(true);
      setError(null);
      setWeather(null);

      const url = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(
        cityName
      )}&units=metric&appid=${apiKey}`;
      const res = await fetch(url);
      const data = await res.json();

      if (res.ok) {
        setWeather(data);
        setCity("");
      } else {
        setError(data.message || "City not found");
      }
    } catch {
      setError("Failed to fetch weather");
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!city.trim()) {
      setError("Please enter a city name");
      return;
    }
    fetchWeather(city.trim());
  };

  const getGradient = (temp: number) => {
    if (temp <= 0) return "from-blue-400 to-blue-700";
    if (temp <= 15) return "from-blue-300 to-green-400";
    if (temp <= 25) return "from-yellow-300 to-orange-400";
    return "from-red-400 to-yellow-500";
  };

  // 🔹 Define left-right animation directly here
  const animationStyle = `
    @keyframes moveLeftRight {
      0%, 100% { transform: translateX(0); }
      50% { transform: translateX(20px); }
    }
  `;

  const moveLeftRight = {
    animation: "moveLeftRight 3s ease-in-out infinite",
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
      {/* Inject animation keyframes directly inside React */}
      <style>{animationStyle}</style>

      <div className="w-full max-w-md">
        <div
          className={`rounded-2xl p-6 shadow-lg text-white bg-gradient-to-br ${
            weather ? getGradient(weather.main.temp) : "from-blue-400 to-blue-700"
          } transition-all duration-500`}
        >
          {/* 🔹 Gradient Text Heading */}
          <h1 className="text-3xl font-extrabold text-center mb-6 bg-gradient-to-r from-blue-300 to-green-500 text-transparent bg-clip-text">
            Weather App
          </h1>

          {/* 🔹 Search Box */}
          <form onSubmit={handleSubmit} className="mb-6">
            <div className="flex gap-3 bg-white/30 backdrop-blur-md p-2 rounded-lg shadow">
              <input
                type="text"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                placeholder="Enter city name"
                className="flex-1 p-2 rounded-md text-black placeholder-gray-600 focus:outline-none bg-white"
              />
              <button
                type="submit"
                className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-md transition"
              >
                Search
              </button>
            </div>
          </form>

          {/* 🔹 Status */}
          {loading && (
            <p className="text-center text-gray-100 font-medium">Loading...</p>
          )}
          {error && (
            <p className="text-center text-red-200 font-medium mb-4">{error}</p>
          )}

          {/* 🔹 Weather Info */}
          {weather && (
            <>
              <h2 className="text-2xl font-bold mb-2 text-center">
                {weather.name}
              </h2>

              {/* Moving Weather Icon */}
              <div className="flex justify-center mb-4">
                <img
                  src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@4x.png`}
                  alt={weather.weather[0].description}
                  style={moveLeftRight}
                  className="w-32 h-32"
                />
              </div>

              <div className="text-center text-5xl font-bold mb-2">
                {Math.round(weather.main.temp)}°C
              </div>

              <p className="capitalize text-center mb-6 text-lg font-medium">
                {weather.weather[0].description}
              </p>

              {/* 🔹 Humidity & Wind Info with Emojis */}
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-white/30 backdrop-blur-md rounded-xl p-4 flex flex-col items-center shadow">
                  <p className="text-sm font-medium">💧 Humidity</p>
                  <p className="text-xl font-bold">{weather.main.humidity}%</p>
                </div>
                <div className="bg-white/30 backdrop-blur-md rounded-xl p-4 flex flex-col items-center shadow">
                  <p className="text-sm font-medium">🌬️ Wind</p>
                  <p className="text-xl font-bold">{weather.wind.speed} m/s</p>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;
