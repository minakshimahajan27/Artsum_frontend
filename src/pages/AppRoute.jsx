
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "../componant/Navbar.jsx";

import ScrollToTop from "./ScrollToTop";
import Home from "../componant/Home.jsx";
import Footer from "../componant/Footer.jsx";
import About from "./About.jsx";
import WindingWire from "./WindingWire.jsx";
import AllProduct from "./AllProduct.jsx";
import MissionVision from "./MissionVision.jsx";
import SolarTransmission from "./SolarTransmission.jsx";
import SolarWaterPump from "./SolarWaterPump.jsx";
import ArmouredCable from "./ArmouredCable.jsx";
import Solution from "./Solution.jsx";
import Quality from "./Quality.jsx";
import Career from "./Career.jsx";
import Contact from "./Contact.jsx";


// import SnackAbout from "./sukanya_snacks/SnackAbout";
function AppRoutes() {
  return (
    <BrowserRouter>
     <ScrollToTop/>
    <Navbar/>
      <Routes>
        <Route path="/" element={<Home/>} />
        <Route path="/about" element={<About/>}/>
        <Route path="/mission" element={<MissionVision/>}/>
        <Route path="/products/winding-wire" element={<WindingWire/>}/>
        <Route path="/products/all-product" element={<AllProduct/>}/>
        <Route path="/products/solar-transmission" element={<SolarTransmission/>}/>
        <Route path="/products/solar-water-pump" element={<SolarWaterPump/>}/>
        <Route path="/products/armoured-cable" element={<ArmouredCable/>}/>
        <Route path="/solutions" element={<Solution/>}/>
        <Route path="/quality" element={<Quality/>}/>
        <Route path="/careers" element={<Career/>}/>
        <Route path="/contact" element={<Contact/>}/>
      </Routes>
      <Footer/>
    </BrowserRouter>
  );
}

export default AppRoutes;
