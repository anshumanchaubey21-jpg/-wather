import { WiHumidity, WiStrongWind, WiBarometer, WiDaySunny } from "react-icons/wi";

const WeatherDetails = ({ wather }) => {

  // ✅ loading handle
  if (!wather) return null;

  return (
    <div className="row g-3">

      <div className="col-6 col-md-3">
        <div className="glass-card p-3 text-center">
          <WiDaySunny size={40} className="icon mb-2" />
          <p className="label-text">Feels Like</p>
          <h5 className="value-text">
            {Math.round(wather.main.feels_like)}°C
          </h5>
        </div>
      </div>

      <div className="col-6 col-md-3">
        <div className="glass-card p-3 text-center">
          <WiHumidity size={40} className="icon mb-2" />
          <p className="label-text">Humidity</p>
          <h5 className="value-text">
            {wather.main.humidity}%
          </h5>
        </div>
      </div>

      <div className="col-6 col-md-3">
        <div className="glass-card p-3 text-center">
          <WiStrongWind size={40} className="icon mb-2" />
          <p className="label-text">Wind</p>
          <h5 className="value-text">
            {wather.wind.speed} km/h
          </h5>
        </div>
      </div>

      <div className="col-6 col-md-3">
        <div className="glass-card p-3 text-center">
          <WiBarometer size={40} className="icon mb-2" />
          <p className="label-text">Pressure</p>
          <h5 className="value-text">
            {wather.main.pressure} hPa
          </h5>
        </div>
      </div>

    </div>
  );
};

export default WeatherDetails;