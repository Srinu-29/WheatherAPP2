import { useState } from "react";
import Search_Box from "./SearchBox";
import Wheather from "./Wheather";
export default function WheatherApp() {
  let [WheatherInfo, setWheatherInfo] = useState({
    newCity: "Hyderabad",
    data: 27,
  });
  let Updateinfo = (newInfo, city) => {
    
    setWheatherInfo((currInfo) => {
      return { ...currInfo, newCity: city, data: newInfo };
    });
  };
  return (
    <div>
      <Search_Box update={Updateinfo} />
      <br></br>
      <Wheather WheatherInfo={WheatherInfo} />
    </div>
  );
}
