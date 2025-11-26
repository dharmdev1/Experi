import React from 'react'
import Front from '../../public/Front.png'

const Banner = () => {
  return (
    <>
    <div className='max-w-screen-2xl container mx-auto md:px-10 px-4 flex flex-col md:flex-row' >
        <div className='w-full md:w-1/2 mt-12 md:mt-32 order-1 '>
      <div className='space-y-12'>
       <h1 className='text-4xl font-bold'> Welcome here to learn something <span className='text-pink-900'>new everyday!!!</span></h1>
        <p className='text-xl font-semibold'>
         Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quod.
         </p>
         

       </div>
       <label className="input validator w-full border rounded-md flex items-center gap-2">
  <svg className="h-[1em] opacity-50" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
    <g
      strokeLinejoin="round"
      strokeLinecap="round"
      strokeWidth="2.5"
      fill="none"
      stroke="currentColor"
    >
      <rect width="20" height="16" x="2" y="4" rx="2"></rect>
      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"></path>
    </g>
  </svg>
  <input type="email" placeholder="mail@site.com" required />
</label>
<div className="validator-hint hidden">Enter valid email address</div>
<button className="btn btn-secondary">Secondary</button>
        </div>
        <div className='w-full md:w-1/2  md:order-1'>
            <img src={Front} className='w-156 h-105 ' alt="banner"/>
        </div>
     </div>   
    </>
   
  )
}

export default Banner