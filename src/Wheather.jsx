import * as React from "react";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import CardMedia from "@mui/material/CardMedia";
import Typography from "@mui/material/Typography";
import CardActionArea from "@mui/material/CardActionArea";
export default function Wheather(WheatherInfo) {
 
  const HOT_URL =
    "https://images.unsplash.com/uploads/14121010130570e22bcdf/e1730efe?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8aG90JTIwd2VhdGhlcnxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&q=60&w=600";
  const COLD_URL =
    "https://images.unsplash.com/photo-1732183940953-4fabd045d5e3?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MzR8fGNvbGQlMjB3ZWF0aGVyfGVufDB8fDB8fHww&auto=format&fit=crop&q=60&w=600";
  const RAIN_URL =
    "https://plus.unsplash.com/premium_photo-1664303017917-71ebeb42343d?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTN8fHJhaW4lMjB3ZWF0aGVyfGVufDB8fDB8fHww&auto=format&fit=crop&q=60&w=600";
  const IMG_URL =
    WheatherInfo.WheatherInfo.data > 30
      ? HOT_URL
      : WheatherInfo.WheatherInfo.data < 25
      ? COLD_URL
      : RAIN_URL;

  return (
    <div>
      <Card sx={{ maxWidth: 345 }}>
        {WheatherInfo.WheatherInfo.data && (
          <CardActionArea>
            <CardMedia
              component="img"
              height="140"
              image={IMG_URL}
              alt="Wheather Information"
            />
            <CardContent>
              <Typography gutterBottom variant="h5" component="span">
                {WheatherInfo.WheatherInfo.newCity && (
                  <p>      Wheather in {WheatherInfo.WheatherInfo.newCity}              </p>
                )}
              </Typography>
              <Typography variant="body2" component="span" sx={{ color: "text.secondary" }}>
                {WheatherInfo.WheatherInfo.data && (
                  <h3>{WheatherInfo.WheatherInfo.data}&deg; C </h3>
                )}
              </Typography>
            </CardContent>
          </CardActionArea>
        )}
      </Card>
    </div>
  );
}
