import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import "./Searchbox.css";
import { useState } from "react";
export default function Searchbox({ updateInfo }) {
  let [city, setCity] = useState("");
  let [error, setError] = useState(false);
  const api_url = "https://api.openweathermap.org/data/2.5/weather";
  const api_key = "8aa387b2b44bbce8ca3eebca768a0c59";

  let getweatherinfo = async () => {
    try {
      let response = await fetch(
        `${api_url}?q=${city}&appid=${api_key}&units=metric`
      );
      let jsonResponse = await response.json();
      // console.log(jsonResponse);
      let result = {
        city: city,
        temp: jsonResponse.main.temp,
        tempMin: jsonResponse.main.temp_min,
        tempMax: jsonResponse.main.temp_max,
        humidity: jsonResponse.main.humidity,
        feelsLike: jsonResponse.main.feels_like,
        weather: jsonResponse.weather[0].description,
      };
      console.log(result);
      return result;
    } catch (err) {
      throw err;
    }
  };

  let handleChange = (e) => {
    setCity(e.target.value);
    setError(false);
  };
  let handleSubmit = async (e) => {
    try {
      e.preventDefault();
      console.log(city);
      setCity("");
      let newinfo = await getweatherinfo();
      updateInfo(newinfo);
    } catch (err) {
      setError(true);
    }
  };
  return (
    <div className="searchbox">
      {/* <h3>search for the weather</h3> */}
      <form onSubmit={handleSubmit}>
        <TextField
          id="city"
          label="City-name"
          variant="outlined"
          required
          value={city}
          onChange={handleChange}
        />
        <br></br>
        <br></br>
        <Button variant="contained" type="submit">
          Search
        </Button>
        {error && <p style={{ color: "red" }}>NO SUCH PLACE FOUND!</p>}
      </form>
    </div>
  );
}
