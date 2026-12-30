
import React from "react";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";

import Header from "./components/Header";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import OurCars from "./pages/Ourcar";
import Services from "./pages/Services";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Booking from "./pages/Booking";
import Login from "./pages/Login";
import AdminLogin from "./pages/AdminLogin";
import SignIn from "./pages/SignIn";
import SignUp from "./pages/SignUp";
import AdminDashboard from "./admin/AdminDashboard";
import Cart from "./pages/Cart";
import CarPage from "./pages/CarPage";
import Wishlist from "./pages/Wishlist";
import Checkout from "./pages/Checkout";

function AppRoutes() {
  const pathname = useLocation().pathname;
  const isAdminDashboard = pathname === "/admin" || pathname.startsWith("/admin/");
  return (
    <>
      {!isAdminDashboard && <Header />}

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/our-cars" element={<OurCars />} />
        <Route path="/services" element={<Services />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/booking" element={<Booking />} />
        <Route path="/login" element={<Login />} />
        <Route path="/admin-login" element={<AdminLogin />} />
        <Route path="/signin" element={<SignIn />} />
        <Route path="/signup" element={<SignUp />} />
        <Route path="/admin/*" element={<AdminDashboard />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/car" element={<CarPage />} />
        <Route path="/wishlist" element={<Wishlist />} />
        <Route path="/checkout" element={<Checkout />} />
      </Routes>

      {!isAdminDashboard && <Footer />}
    </>
  );
}

function App() {
  return <BrowserRouter><AppRoutes /></BrowserRouter>;
}

export default App;




