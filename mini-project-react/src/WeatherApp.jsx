import SearchBox from "./SearchBox";
import InfoBox from "./InfoBox";
import { useState } from "react";
export default function WeatherApp() {
    let [weatherInfo,setweatherInfo]=useState({
        temperature: "70",
        tempmin: "20",
        tempmax: "30",
        humidity: "60",
        feelslike: "27",
        description: "clear sky",
        city: "Sample City",
        
    });
    console.log(weatherInfo);


    let updateInfo=(result) =>{
        setweatherInfo(result);
    }
    return (
        <>
          <h2 style={{textAlign:"center"}}>Weather App by Hemant</h2>
          <SearchBox updateInfo={updateInfo}/>
          <InfoBox info={weatherInfo}/>
        </>
    );
}