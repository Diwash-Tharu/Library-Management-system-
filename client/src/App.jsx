import React from "react";
import {BrowserRouter as Router, Routes, Route} from "react-router-dom"
import Home from "./pages/Home";
import ForgotPassword from "./pages/ForgotPassword";
import Login from "./pages/Login";
import OTP from "./pages/OTP";
import Register from "./pages/Register";
import ResetPassword from "./pages/ResetPassword";
import { ToastContainer} from "react-toastify";

const App = () => {
 return <Router>
  <Routes>
    <Route path ="/" element={<Home/>}/>
    <Route path ="/" element={<Login/>}/>
    <Route path ="/" element={<Register/>}/>
    <Route path ="/" element={<ForgotPassword/>}/>
    <Route path ="/" element={<OTP/>}/>
    <Route path ="/" element={<ResetPassword/>}/>
  </Routes>
  <ToastContainer them ="dark"/>
 </Router>
};

export default App;
