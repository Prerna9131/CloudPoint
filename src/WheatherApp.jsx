import SearchBox from "./SearchBox";
import InfoBox  from "./infoBox";
import { useState } from "react";

export default function WheatherApp() {
    const [weatherInfo, setWheatherInfo] = useState({
        city: "Wonderland",
        feelsLike: 24.84,
        temp: 25.85,
        tempMax: 25.05,
        humidity: 47,
        wheather: "haze",
    });

    let updateInfo = (newInfo) => {
        setWheatherInfo(newInfo);
    };
    return (
        <div style = {{ textAlign: "center"}}>
            <h2>Wheather App by Delta</h2>
            <SearchBox updateInfo={updateInfo}/>
            <InfoBox info={weatherInfo}/>
        </div>
    );
}