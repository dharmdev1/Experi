import React from 'react'
import './index.css'
import { Route, Routes } from 'react-router-dom'
import Home from './Pages/Home.jsx';
import Courses from './Pages/Courses.jsx';
import Signup from './components/Signup.jsx';
import { Login } from './components/Login.jsx';
import Aboutus from './Pages/Aboutus.jsx';
import Contactus from './Pages/Contactus.jsx';


function App() {
  return (
  <>
  <Routes>
  <Route path="/" element={<Home/>}/>
    <Route path="/course" element={<Courses/>}/>
    <Route path="/Signup" element={<Signup/>}/>
    <Route path="/Login" element={<Login/>}/>
    <Route path="/Aboutus" element={<Aboutus/>}/>
    <Route path="/Contact" element={<Contactus/>}/>

  </Routes>
 
 
  </>
 
  )
}

export default App 