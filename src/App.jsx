import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.min.js";
import "./App.css";
import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Getproducts from "./components/Getproducts";
import Addproducts from "./components/Addproducts";
import Signin from "./components/Signin";
import Signup from "./components/Signup";
import Mpesapayment from "./components/Mpesapayment";
import ContactUs from "./components/ContactUs";
import Videos from "./components/Video";

const App = () => {
  return (
    <BrowserRouter>
      <div className="d-flex flex-column min-vh-100">
        {/* Navigation bar */}
        <Navbar />

        {/* Dynamic Route Pages */}
        <main className="flex-grow-1">
          <Routes>
            <Route path="/" element={<Getproducts />} />
            <Route path="/contact" element={<ContactUs />} />
            <Route path="/addproducts" element={<Addproducts />} />
            <Route path="/signin" element={<Signin />} />
            <Route path="/signup" element={<Signup />} />
            <Route path="/mpesapayment" element={<Mpesapayment />} />
            <Route path="/videos" element={<Videos />} />
          </Routes>
        </main>


        {/* Global Footer */}
        <Footer />
      </div>
    </BrowserRouter>
  );
};

export default App;
