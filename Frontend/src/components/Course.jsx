
import React from 'react'
import Cards from './Cards';
import list from '../data/list.json';
import Slider from 'react-slick';
import { Link }  from 'react-router-dom';
 
const Course = () => {

  return (
    <>
        <div className='max-w-screen-2xl container mx-auto md:px-10 px-4'>
            <div className='mt-32 items-center justify-center text-center'>
                <h1 className='text-2xl font-semibold md:text-4xl'> We are delighted to have you <span className='text-pink-500'>Here !:</span></h1>
                <p> Explore our wide range of courses and start your learning journey today!</p>
                <Link to="/">
                  <button className='mt-6 bg-pink-500 text-white px-6 py-2 rounded-md hover:bg-pink-600 transition duration-300'>
                  GO TO HOMEPAGE
                </button>
                </Link>

            </div>
            <div className='mt-12 grid grid-cols-1 md:grid-cols-3 gap-6'>
            
              {list.map((item)=>(
                <Cards key={item.id} item={item}/>
              ))}
              
            </div>
        </div>
    </>
  )
}
export default Course;
