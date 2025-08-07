
// import React, { useState, useEffect } from 'react';
// import axios from 'axios'; // npm install axios

// // A mock API key - replace with a real one from OpenWeatherMap
// const API_KEY = 'YOUR_API_KEY_HERE';
// const CITY = 'Indore'; // Could come from user profile later

// const WeatherWidget = () => {
//   const [weather, setWeather] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);

//   useEffect(() => {
//     const fetchWeather = async () => {
//       try {
//         const response = await axios.get(
//           `https://api.openweathermap.org/data/2.5/weather?q=${CITY}&appid=${API_KEY}&units=metric`
//         );
//         setWeather(response.data);
//       } catch (err) {
//         setError('Could not fetch weather data.');
//         console.error(err);
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchWeather();
//   }, []); // Empty dependency array means this runs once on mount

//   if (loading) return <div className="p-4 bg-white rounded-lg shadow">Loading weather...</div>;
//   if (error) return <div className="p-4 bg-red-100 text-red-700 rounded-lg shadow">{error}</div>;

//   return (
//     <div className="p-4 bg-blue-500 text-white rounded-lg shadow-lg">
//       <h3 className="font-bold text-lg">{weather.name} Weather</h3>
//       <div className="flex items-center justify-between mt-2">
//         <p className="text-4xl font-bold">{Math.round(weather.main.temp)}°C</p>
//         <div className="text-right">
//           <p className="capitalize">{weather.weather[0].description}</p>
//           <p>Humidity: {weather.main.humidity}%</p>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default WeatherWidget;




// src/components/dashboard/WeatherWidget.jsx

// import React, { useState, useEffect } from 'react';
// import DashboardWidget from "../common/DashboardWidget";
// import axios from 'axios';

// // Get the API key from environment variables
// const API_KEY = import.meta.env.VITE_OPENWEATHER_API_KEY;
// const LOCATION = 'Indore'; // Using the location from our context

// const WeatherWidget = () => {
//   const [weatherData, setWeatherData] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);

//   useEffect(() => {
//     // Define the function to fetch data
//     const fetchWeather = async () => {
//       if (!API_KEY) {
//         setError("Weather API key is missing.");
//         setLoading(false);
//         return;
//       }

//       try {
//         setLoading(true);
//         const response = await axios.get(
//           `https://api.openweathermap.org/data/2.5/weather?q=${LOCATION}&appid=${API_KEY}&units=metric`
//         );
//         setWeatherData(response.data);
//         setError(null);
//       } catch (err) {
//         setError("Could not fetch weather. Please check API key and location.");
//         console.error(err);
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchWeather();
//   }, []); // The empty array [] means this effect runs only once when the component mounts

//   // --- Render Logic ---
//   const renderContent = () => {
//     if (loading) {
//       return <p className="text-gray-600">Loading weather...</p>;
//     }

//     if (error) {
//       return <p className="text-red-500 font-semibold">{error}</p>;
//     }

//     if (!weatherData) {
//       return null;
//     }

//     const { name, main, weather } = weatherData;
//     const iconCode = weather[0].icon;

//     return (
//       <div className="flex flex-col items-center justify-center text-center h-full">
//         <img
//           src={`http://openweathermap.org/img/wn/${iconCode}@2x.png`}
//           alt={weather[0].description}
//           className="w-20 h-20"
//         />
//         <p className="text-5xl font-bold text-gray-800">{Math.round(main.temp)}°C</p>
//         <p className="text-lg text-gray-600 capitalize">{weather[0].description}</p>
//         <p className="text-sm text-gray-500 mt-2">Humidity: {main.humidity}%</p>
//       </div>
//     );
//   };

//   return (
//     <DashboardWidget title={`Weather in ${LOCATION}`}>
//       {renderContent()}
//     </DashboardWidget>
//   );
// };

// export default WeatherWidget;


// src/components/dashboard/WeatherWidget.jsx

import React, { useState, useEffect } from 'react';
import DashboardWidget from "../common/DashboardWidget";
import axios from 'axios';

// Get the API key from environment variables
const API_KEY = import.meta.env.VITE_OPENWEATHER_API_KEY;

const WeatherWidget = () => {
  const [weatherData, setWeatherData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [location, setLocation] = useState('your location');

  // This effect runs once to get the user's location
  useEffect(() => {
    // Check if geolocation is supported by the browser
    if (!navigator.geolocation) {
      setError("Geolocation is not supported by your browser.");
      setLoading(false);
      return;
    }

    // Success handler: called when coordinates are found
    const successHandler = async (position) => {
      const { latitude, longitude } = position.coords;
      await fetchWeatherByCoords(latitude, longitude);
    };

    // Error handler: called if location access is denied or fails
    const errorHandler = (err) => {
      setError(`Location access denied. Please allow location access to see local weather.`);
      setLoading(false);
      console.error(err);
    };

    // Ask the browser for the user's current position
    navigator.geolocation.getCurrentPosition(successHandler, errorHandler);

  }, []); // Empty array ensures this runs only once

  // New function to fetch weather using coordinates
  const fetchWeatherByCoords = async (lat, lon) => {
    if (!API_KEY) {
      setError("Weather API key is missing.");
      setLoading(false);
      return;
    }
    
    try {
      setLoading(true);
      const response = await axios.get(
        `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`
      );
      setWeatherData(response.data);
      setLocation(response.data.name); // Update location name from API response
      setError(null);
    } catch (err) {
      setError("Could not fetch weather data.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  // --- Render Logic ---
  const renderContent = () => {
    if (loading) {
      return <p className="text-gray-600">Getting location and weather...</p>;
    }

    if (error) {
      return <p className="text-red-500 font-semibold">{error}</p>;
    }

    if (!weatherData) {
      return null;
    }

    const { main, weather } = weatherData;
    const iconCode = weather[0].icon;

    return (
      <div className="flex flex-col items-center justify-center text-center h-full">
        <img
          src={`http://openweathermap.org/img/wn/${iconCode}@2x.png`}
          alt={weather[0].description}
          className="w-20 h-20"
        />
        <p className="text-5xl font-bold text-gray-800">{Math.round(main.temp)}°C</p>
        <p className="text-lg text-gray-600 capitalize">{weather[0].description}</p>
        <p className="text-sm text-gray-500 mt-2">Humidity: {main.humidity}%</p>
      </div>
    );
  };

  return (
    <DashboardWidget title={`Weather in ${location}`}>
      {renderContent()}
    </DashboardWidget>
  );
};

export default WeatherWidget;