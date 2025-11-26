import React from 'react'
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import Course from '../components/Course';


export const Courses = () => {
  return (
    <>
         <Navbar/>
         <div>
          <Course/>
         </div>
     
     <Footer/>  
    </>
  
  )
}
export default Courses;
