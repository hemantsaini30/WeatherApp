import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import './SearchBox.css';
import { useState } from 'react';
export default function SearchBox({updateInfo}) {
     let [city, setCity] = useState("");
     let [error, setError] = useState(false);

    const API_URL="https://api.openweathermap.org/data/2.5/weather";
    const API_KEY="5f769624cf8c3220d1a0bee00f6b34fe";

    let getWeatherInfo = async () => {
       try{
         let response = await fetch(`${API_URL}?q=${city}&appid=${API_KEY}&units=metric`);
        let jsonResponse = await response.json();
        
        let result = {
            temperature: jsonResponse.main.temp,
            tempmin: jsonResponse.main.temp_min,
            tempmax: jsonResponse.main.temp_max,
            humidity: jsonResponse.main.humidity,
            feelslike: jsonResponse.main.feels_like,
            description: jsonResponse.weather[0].description,
            city: jsonResponse.name,
        }
        
        return result;
       } catch(error){
        throw error;
       }
    }
   

    let handleChange = (evt) => {
        setCity(evt.target.value);
    };

    let handleSubmit = async (evt) => {
        try{
            evt.preventDefault();
        setCity("");
        let info =await getWeatherInfo();
        updateInfo(info);
        } catch(error){
            setError(true);
        }
    };

    return (
    <div className='SearchBox'>
    
    <form onSubmit={handleSubmit}>
         <TextField id="outlined-basic" label="City Name" variant="outlined" value={city} onChange={handleChange} required/>
         <br></br><br></br>
         <Button variant="contained" type="submit">
            Search
          </Button>
          <p style={{color:"red"}}>{error ? "City not found" : ""}</p>
    </form>
    </div>);
}