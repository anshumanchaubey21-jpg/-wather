import { WiDaySunny } from "react-icons/wi";
import React from "react";

const WeatherCard = ({ wather }) => {

  // ✅ loading handle
  if (!wather) return <h3 className="text-white">Loading...</h3>;

  return (
    <div className="weather-card glass-card p-4 mb-4 text-center">
      
      <div className="d-flex justify-content-between">
        <div>
          <h3 className="main-text">{wather.name}</h3>
          <p className="sub-text mb-0">{wather.sys.country}</p>
        </div>
        <p className="sub-text">
          {new Date().toLocaleDateString("en-US", { weekday: "long" })}
        </p>
      </div>

      <WiDaySunny size={80} className="text-warning my-3" />

      {/* 🔥 Dynamic temp */}
      <h1 className="temp-text">{Math.round(wather.main.temp)}°C</h1>

      {/* 🔥 Dynamic weather */}
      <p className="sub-text mb-0">
        {wather.weather[0].description}
      </p>

    </div>
  );
};

export default WeatherCard;