import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./Home";
import Login from "./Login";
import Register from "./Register";
import Dashboard from "./Dashboard";
import DonateFood from "./DonateFood";
import ViewDonations from "./ViewDonations";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/donate" element={<DonateFood />} />
        <Route path="/donations" element={<ViewDonations />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;