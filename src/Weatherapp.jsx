import Searchbox from "./searchbox";
import Infobox from "./infobox";
import { useState } from "react";
export default function Weatherapp() {
  const [weatherinfo, setWeatherinfo] = useState({
    city: "rajkot",
    feelsLike: 33.37,
    humidity: 71,
    temp: 29.2,
    tempMax: 29.2,
    tempMin: 29.2,
    weather: "broken clouds",
  });

  let updateInfo = (newinfo) => {
    setWeatherinfo(newinfo);
  };
  return (
    <div style={{ textAlign: "center" }}>
      <h2>Weather app by Charmi</h2>
      <Searchbox updateInfo={updateInfo} />
      <Infobox info={weatherinfo} />
    </div>
  );
}
