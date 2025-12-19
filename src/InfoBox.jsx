
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import CardMedia from "@mui/material/CardMedia";
import Typography from "@mui/material/Typography";
import ThunderstormIcon from '@mui/icons-material/Thunderstorm';
import AcUnitIcon from '@mui/icons-material/AcUnit';
import WbSunnyIcon from '@mui/icons-material/WbSunny';
import "./InfoBox.css";

export default function InfoBox({info}) {
  const INIT_URL = "https://tse1.mm.bing.net/th/id/OIP.xnTBy37b9o_cucZq7FtBuQHaFj?pid=Api&P=0&h=220";

  let COLD_URL="https://tse4.mm.bing.net/th/id/OIP.debaDUCrSwMCZ-r2rP42BQHaE7?pid=Api&P=0&h=220";
  let HOT_URL="https://tse1.mm.bing.net/th/id/OIP.4N5wtFTxa0aOPRP9idGMCgHaE7?pid=Api&P=0&h=220";
  let RAIN_URL="https://static.vecteezy.com/system/resources/previews/042/146/565/non_2x/ai-generated-beautiful-rain-day-view-photo.jpg";

return (
    <div className="InfoBox">
      <div className="cardContainer">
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
           {info.city}{" "}
           {info.humidity > 80 ? (
  <ThunderstormIcon />
) : info.temp > 15 ? (
  <WbSunnyIcon />
) : (
  <AcUnitIcon />
)}

          </Typography>
          <Typography variant="body2" color="text.secondary" component={"span"}>
            <p>Temperature = {info.temp}&deg;C</p>
            <p>Humidity = {info.humidity}</p>
            <p>The weather can be described as <i>{info.weather} </i> and  feels like {info.feelsLike}&deg;C</p>
          </Typography>
        </CardContent>
       
      </Card>
      </div>
    </div>
  );
};