import React, { useState} from "react";
import InitData from "./InitData";
import { useJsApiLoader } from "@react-google-maps/api";
import TemplateLayout from "./templates/TemplateLayout";
var App = () => {
  InitData();
  const [ libraries ] = useState(['places']);
  useJsApiLoader({ googleMapsApiKey: 'AIzaSyDYCSSv9O2XmFIWrsBRFDvcNLRephrpcmE', libraries: libraries });

  return  <TemplateLayout />
}
export default App;