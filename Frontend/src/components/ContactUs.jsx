import React, { useState } from "react";

const ContactUs = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(form);
    alert("Message sent!");
  };

  return (
    <div className="max-w-xl mx-auto px-6 py-16">
      <h2 className="text-4xl font-bold text-center mb-8">Contact Us</h2>

      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          type="text"
          name="name"
          placeholder="Your Name"
          className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-pink-400 outline-none"
          onChange={handleChange}
          value={form.name}
          required
        />

        <input
          type="email"
          name="email"
          placeholder="Your Email"
          className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-pink-400 outline-none"
          onChange={handleChange}
          value={form.email}
          required
        />

        <textarea
          name="message"
          placeholder="Your Message"
          rows="5"
          className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-pink-400 outline-none"
          onChange={handleChange}
          value={form.message}
          required
        ></textarea>

        <button
          type="submit"
          className="w-full px-6 py-3 bg-pink-600 text-white rounded-lg transition-all duration-300 hover:bg-pink-700 hover:scale-105"
        >
          Send Message
        </button>
      </form>
    </div>
  );
};

export default ContactUs;
