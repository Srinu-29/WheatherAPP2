import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import {  useState } from "react";
import Wheather from "./Wheather";

export default function Search_Box({ update }) {
  let [city, setCity] = useState("");
  let [Err, setErr] = useState(false);
  
  let onChange = (evt) => {
    setCity(evt.target.value);
  };
  async function GetWheather() {
    try {
      let URL = `https://geocoding-api.open-meteo.com/v1/search?name=${city}`;
      let GeoDataRes = await fetch(URL);

      const GeoD = await GeoDataRes.json();
      if (!GeoD.results || GeoD.results.length === 0) {
        throw new Error("City not found");
      }
      console.log(GeoD);

      let { latitude, longitude } = GeoD.results[0];

      let WheatherRes = await fetch(
        `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true`
      );

      let WheatherData = await WheatherRes.json();
      const temp = WheatherData.current_weather.temperature;
      console.log(temp);
      setErr(false);
      return temp;
    } catch (err) {
      throw new err;
    }
  }
  let onSubmit = async (evt) => {
    try{
      evt.preventDefault();
    let newInfo = await GetWheather();
    update(newInfo, city);
    
    setCity("");
    } catch (err) {
      err;
      setErr(true);
    }
    
  };
  return (
    <>
      <form onSubmit={onSubmit}>
        <TextField
          id="demo-helper-text-misaligned-no-helper"
          label="City Name"
          onChange={onChange}
          value={city}
          required
        />
        <br></br>
        <br></br>
        <Button variant="contained" color="success" type="submit">
          {" "}
          Search !
        </Button>
      </form>
      {Err && <h3 style={{color:"red"}}> Such Place doesn't exist </h3>}
    </>
  );
}
