import React from "react";

const AboutUs = () => {
  return (
    <div className="max-w-4xl mx-auto px-6 py-16">
      <h2 className="text-4xl font-bold text-center mb-8">About Us</h2>

      <p className="text-lg text-gray-700 leading-relaxed mb-6">
        Welcome to our platform! We are dedicated to providing the best
        experience for our users. Our goal is to build high-quality and
        user-friendly applications using modern technologies like the MERN stack.
      </p>

      <p className="text-lg text-gray-700 leading-relaxed mb-6">
        Our mission is to deliver efficient, powerful, and scalable digital
        solutions that help individuals and businesses achieve more. We believe
        in constant learning, innovation, and improvement.
      </p>

      <div className="text-center">
        <button className="px-6 py-3 bg-pink-600 text-white rounded-lg transition-all duration-300 hover:bg-pink-700 hover:scale-105">
          Learn More
        </button>
      </div>
    </div>
  );
};

export default AboutUs;
