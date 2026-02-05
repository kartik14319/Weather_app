import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import "./SearchBox.css";
import { useState } from "react";

export default function SearchBox({updateInfo}) {
    let [city,setCity] = useState("");
    let [error,setError] = useState(false);


  const API_URL = "https://api.weatherapi.com/v1/current.json";
  const API_KEY = import.meta.env.VITE_WEATHER_API_KEY;


    let getWeatherInfo = async() => {
      try{
    let response = await fetch(`${API_URL}?key=${API_KEY}&q=${city}&aqi=no`);
    let jsonResponse = await response.json();   
    console.log(jsonResponse);

      let result = {
        city:city,
        temp: jsonResponse.current.temp_c,
        humidity: jsonResponse.current.humidity,
        feelsLike: jsonResponse.current.feelslike_c,
        weather: jsonResponse.current.condition.text,
        // icon: jsonResponse.current.condition.icon,
      };
console.log(result);
return result;
    } catch(err){
      throw err;
    }
  };


    let handleChange = (evt) =>{
        setCity(evt.target.value);
    };

    let handleSubmit = async(evt) =>{
      try{
        evt.preventDefault();
        console.log(city);
       setCity("");
let newInfo = await getWeatherInfo();
updateInfo(newInfo);
      } catch(err){
        setError(true);

      }
    };

  return (
    <div className="SearchBox">
     
      <form onSubmit={handleSubmit}>
        <TextField id="city" label="City Name" variant="outlined" required  value={city} onChange={handleChange}/>
        <br /><br /><br />
        <Button variant="contained" type="submit">
          Search
        </Button>
        {error && <p style={{ color: "red" }}>No such place exists!</p>}

      </form>
    </div>
  );
}