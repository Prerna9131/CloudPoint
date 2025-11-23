import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import "./InfoBox.css";
import ThunderstormIcon from '@mui/icons-material/Thunderstorm';
import AcUnitIcon from '@mui/icons-material/AcUnit';
import SunnyIcon from '@mui/icons-material/Sunny';

export default function InfoBox({ info }) {
    let HOT_URL = "https://wud.qa/wp-content/uploads/2021/06/opt__aboutcom__coeus__resources__content_migration__mnn__images__2018__07__palm_trees_hot_sun-f8e20b86425b492f9d777d92db46db49.jpg"
    let COLD_URL = "https://www.shutterstock.com/image-photo/winter-forest-south-park-sofia-600nw-2483073899.jpg"
    let RAIN_URL = "https://static.vecteezy.com/system/resources/thumbnails/056/635/420/small/rainy-day-wallpaper-hd-photo.jpeg"
    // let info = {
    //     city: "Dehli",
    //     feelsLike: 24.84,
    //     temp: 25.85,
    //     tempMax: 25.05,
    //     humidity: 47,
    //     wheather: "haze",
    // };
    return (
        <div className="InfoBox">
            {/* <h2>WheatherInfo - {info.wheather}</h2> */}
            <div className='cardContainer'>
            <Card sx={{ maxWidth: 345 }}>
      <CardMedia
        sx={{ height: 140 }}
        image={
          info.humidity > 80
          ? RAIN_URL
          : info.temp > 15
          ? HOT_URL
          : COLD_URL
        }
        title="green iguana"
      />
      <CardContent>
        <Typography gutterBottom variant="h5" component="div">
            {info.city}
            {info.humidity > 80
          ? < ThunderstormIcon/>
          : info.temp > 15
          ? <SunnyIcon/>
          : <AcUnitIcon/>}
        </Typography>
        <Typography variant="body2" color= "text.secondary" component={"span"}>
            <p>Temprature = {info.temp}&deg;C</p>
            <p>Temprature = {info.humidity}</p>
            <p>Temprature = {info.tempMin}&deg;C</p>
            <p>Temprature = {info.tempMax}&deg;C</p>
             <p>
                the wheather can be described as <i>{info.weather}</i> and feels
                like {info.feelsLike}&deg;C
             </p>
        </Typography>
      </CardContent>
    </Card>
    </div>
        </div>
    );
  }