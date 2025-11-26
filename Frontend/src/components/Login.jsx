import React from 'react'
import { Link } from 'react-router-dom'
import Signup from './Signup'

export const Login = () => {
  return (
    <>
        <div>
            <dialog id="my_modal_3" className="modal">
  <div className="modal-box">
    <form method="dialog">
      {/* if there is a button in form, it will close the modal */}
      <button className="btn btn-sm btn-circle btn-ghost absolute right-2 top-2">✕</button>
    </form>
    <h3 className="font-bold text-lg text-center">LOGIN</h3>
    <span className='font-semibold'>Email</span>
    <input type='email' placeholder='Enter your email' className='input input-bordered w-full my-2 '/>
    <span className='font-semibold'>Password</span>
    <input type='password' placeholder='Enter your password' className='input input-bordered w-full my-2'/>
    <button className='btn btn-primary w-full mt-6 bg-pink-500 text-white px-6 py-2 rounded-md hover:bg-pink-600 transition duration-300 '>Login</button>
    <span className='text-sm'>Don't have an account?
      <Link to='/Signup' className='text-pink-500'>
       Sign Up
       </Link>
    </span>
   
  </div>
</dialog>
        </div>
    </>
  )
}

export default Login;