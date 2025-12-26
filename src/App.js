import logo from './logo.svg';
import './App.css';
import Login_old from './Login_old';
import Dashboard from './Dashboard';
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";

import HomeCopy from './HomeCopy';
import Loginn from './Loginn';

import LoginTest from './GoldMedal/Login';
import Login from './components/Login';
import DefaultErp from './components/DefaultErp';
import MainErp from './components/MainErp';
import Qrcodesyncprocess from './components/Qrcodesyncprocess';

import ProtectedRoute from './Services/ProtectedRoute';

import { useEffect, useState } from "react";



function App() {

  // const [role, setRole] = useState(null);

  // // Load role when app starts
  // useEffect(() => {
  //   const r = localStorage.getItem("role");
  //   setRole(r);
  //   console.log(r);
  // }, []);

  



  const role = localStorage.getItem("role"); // Admin / Other / User

  const NavBar = () =>
  (
    <nav>
      <Link className='btn' to='/'>Welcome</Link> | 
      {/* <Link className='btn' to='/Home'>Home</Link>  | <Link className='btn' to='/Login'>Login</Link> | */}
      <Link className='btn' to='/Default'>Default</Link>  |  
      {/* <Route path='/Qrcodesyncprocess' element={<Qrcodesyncprocess/>}/> */}      

    </nav>
  );// A simple navigation bar component


  return (
    <div className="">
      {/* // 1. BrowserRouter wraps the entire application */}
    <BrowserRouter>
      {/* Optional: Navigation links */}
      <NavBar />

      {/* 2. Routes defines the area where components will be rendered based on the URL */}
      <Routes>

        {/* 3. Route maps a path to a specific component */}
        <Route path="/" element={<LoginTest />} />
        <Route path='/Default' element={<DefaultErp />} />      

        {/* Authorization */}        
        <Route path="/Dashboard" element={
          <ProtectedRoute allowedRoles={["Admin", "User", "Other"]}>
            <MainErp />
          </ProtectedRoute>
        } />

        <Route path="/Qrcodesyncprocess" element={
          <ProtectedRoute allowedRoles={["Admin"]}>
            <Qrcodesyncprocess />
          </ProtectedRoute>
        } />
        
        {/* Optional: A route for 404/Not Found pages */}
        <Route path="*" element={<h1>404 - Not Found</h1>} />

      </Routes>
    </BrowserRouter>
    </div>
    
  );
}

export default App;
