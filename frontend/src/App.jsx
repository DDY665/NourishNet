import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";

import Home from "./pages/Home";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import FoodRequest from "./pages/FoodRequest";
import OrgSignup from "./pages/OrgSignup";
import VolunteerSignup from "./pages/VolunteerSignup";

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/login" element={<Login />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/fr" element={<FoodRequest />} />
        <Route path="/osignup" element={<OrgSignup />} />
        <Route path="/vsignup" element={<VolunteerSignup />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
