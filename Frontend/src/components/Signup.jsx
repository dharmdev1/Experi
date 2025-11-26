import React, { useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

function Signup() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: ""
  });

  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post("http://localhost:5000/api/signup", formData);

      setMessage("Signup successful!");
      console.log(res.data);
    } catch (error) {
      setMessage("Signup failed. Try again.");
      console.error(error);
    }
  };

  return (
    <div className="w-full min-h-screen flex items-center justify-center bg-gray-100 p-4">
      <form
        onSubmit={handleSubmit}
        className="bg-white shadow-xl rounded-xl p-6 w-full max-w-md"
      >
        <h2 className="text-3xl font-bold text-center mb-6">Create Account</h2>

        {message && (
          <p className="text-center mb-4 text-sm text-black">{message}</p>
        )}

        <div className="mb-4">
          <label className="block font-semibold mb-1">Full Name</label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            className="w-full p-2 border rounded-md outline-none border-gray-300
                       focus:border-blue-500"
            placeholder="John Doe"
            required
          />
        </div>

        <div className="mb-4">
          <label className="block font-semibold mb-1">Email</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            className="w-full p-2 border rounded-md outline-none border-gray-300
                       focus:border-blue-500"
            placeholder="you@example.com"
            required
          />
        </div>

        <div className="mb-4">
          <label className="block font-semibold mb-1">Password</label>
          <input
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            className="w-full p-2 border rounded-md outline-none border-gray-300
                       focus:border-blue-500"
            placeholder="••••••••"
            required
          />
        </div>

        <button
          type="submit"
          className="w-full bg-pink-500 text-white px-6 py-2 rounded-md hover:bg-pink-600 transition duration-300 "
        >
          Sign Up
        </button>

        <p className="text-center mt-4 text-sm">
          Already have an account?{" "}
          <Link to='/Login' className='text-pink-500 font-semibold hover:text-pink-600  transition duration-300'>
        Login
       </Link> 
            
            
        
        </p>
      </form>
    </div>
  );
}

export default Signup;
