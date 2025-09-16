import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Scan from "./pages/Scan";
import MapPage from "./pages/MapPage";
import Chatbot from "./pages/Chatbot";
import About from "./pages/About";
import Profile from "./pages/Profile";


export default function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/scan" element={<Scan />} />
        <Route path="/map" element={<MapPage />} />
        <Route path="/chatbot" element={<Chatbot />} />
        <Route path="/about" element={<About />} />
         <Route path="/profile" element={<Profile />} />
      </Routes>
    </Router>
  );
}
