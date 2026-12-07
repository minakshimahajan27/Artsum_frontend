
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "../componant/Navbar.jsx";

import ScrollToTop from "./ScrollToTop";
import Home from "../componant/Home.jsx";
import Footer from "../componant/Footer.jsx";


// import SnackAbout from "./sukanya_snacks/SnackAbout";
function AppRoutes() {
  return (
    <BrowserRouter>
     <ScrollToTop/>
    <Navbar/>
      <Routes>
        <Route path="/" element={<Home/>} />
      </Routes>
      <Footer/>
    </BrowserRouter>
  );
}

export default AppRoutes;
