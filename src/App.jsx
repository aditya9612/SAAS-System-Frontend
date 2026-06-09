import { BrowserRouter, Routes, Route } from "react-router-dom";

import RegisterChoice from "./pages/RegisterChoice";
import AdminRegister from "./pages/AdminRegister";
import StoreOwnerRegister from "./pages/StoreOwnerRegister";
import StaffRegister from "./pages/StaffRegister";

import "./styles/register.css";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<RegisterChoice />} />
        <Route path="/admin" element={<AdminRegister />} />
        <Route path="/store-owner" element={<StoreOwnerRegister />} />
        <Route path="/staff" element={<StaffRegister />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;