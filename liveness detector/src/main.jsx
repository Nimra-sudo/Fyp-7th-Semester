import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./component/Login";
import Dashboard from "./component/Dashboard";
import "./App.css";
  import Log from "./component/Log";
    import Admin from "./component/Admin";
import Setting from "./component/Setting";

ReactDOM.createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/log" element={<Log />} />
       <Route path="/admin" element={<Admin />} />
      <Route path="/settings" element={<Setting />} />
    


    </Routes>
  </BrowserRouter>
);