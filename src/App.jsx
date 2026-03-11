import React from "react";
import FormComponent from "./components/LoginForm";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Register from "./pages/Register";
import ResetPasswordComponent from "./components/ResetPasswordComponent";
function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/reset-password" element={<ResetPasswordComponent />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
