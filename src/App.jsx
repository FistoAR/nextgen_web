import { react, useEffect } from "react";
import "./App.css";
import Navbar from "./Components/navbar";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Home from "./Layouts/home";
import About from "./Layouts/about";
import Gallery from "./Layouts/gallery";
import Services from "./Layouts/services";
import ContactUs from "./Layouts/contact_us";
import Layout from "./Components/layout";
import Aos from "aos";

function App() {

  useEffect(() => {
    Aos.init({
      duration: 1000, // animation duration in ms
    });
  }, []);

  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="about" element={<About />} />
            <Route path="gallery" element={<Gallery />} />
            <Route path="services" element={<Services />} />
            <Route path="contact" element={<ContactUs />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
