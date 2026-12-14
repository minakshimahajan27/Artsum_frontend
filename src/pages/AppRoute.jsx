
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "../componant/Navbar.jsx";

import ScrollToTop from "./ScrollToTop";
import Home from "../componant/Home.jsx";
import Footer from "../componant/Footer.jsx";
import About from "./About.jsx";
import Mission from "./Mission.jsx";
import Vision from "./Vision.jsx";
import WindingWire from "./WindingWire.jsx";
import AllProduct from "./AllProduct.jsx";


// import SnackAbout from "./sukanya_snacks/SnackAbout";
function AppRoutes() {
  return (
    <BrowserRouter>
     <ScrollToTop/>
    <Navbar/>
      <Routes>
        <Route path="/" element={<Home/>} />
        <Route path="/about" element={<About/>}/>
        <Route path="/mission" element={<Mission/>}/>
        <Route path="/vision" element={<Vision/>}/>
        <Route path="/products/winding-wire" element={<WindingWire/>}/>
         <Route path="/products/all-product" element={<AllProduct/>}/>
      </Routes>
      <Footer/>
    </BrowserRouter>
  );
}

export default AppRoutes;
