import React, { useState } from "react";
import Navbar from "../Components/Navbar";

const Contactcom = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
    alert("Thank you for contacting us!");
    setFormData({ name: "", email: "", message: "" });
  };

  return (
    <div className="min-h-screen bg-[#222] flex items-center justify-center p-6 pt-16">
        <Navbar/>

      <div className="bg-[#222] shadow-[0px_4px_14px_#227fcb] rounded-xl w-full max-w-3xl p-8">
        <h1 className="text-3xl font-bold text-center text-blue-600 mb-6">Contact Us</h1>
        <p className="text-center text-gray-300 mb-8">
          Have questions? We'd love to hear from you. Send us a message!
        </p>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-gray-300 mb-2" htmlFor="name">Name</label>
            <input
              type="text"
              name="name"
              placeholder='Your name...'
              id="name"
              value={formData.name}
              onChange={handleChange}
              className="w-full border border-gray-700 text-white rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>
          <div>
            <label className="block text-gray-300 mb-2" htmlFor="email">Email</label>
            <input
              type="email"
              name="email"
              id="email"
              value={formData.email}
              onChange={handleChange}
              placeholder='Your Email...'
              className="w-full border text-white border-gray-700 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>
          <div>
            <label className="block text-gray-300 mb-2" htmlFor="message">Message</label>
            <textarea
              name="message"
              placeholder='Your massage...'
              id="message"
              value={formData.message}
              onChange={handleChange}
              className="w-full border border-gray-700 rounded-lg text-gray-300 p-3 h-32 resize-none focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            ></textarea>
          </div>
          <button
            type="submit"
            className="w-full bg-blue-600 cursor-pointer text-gray-300 font-semibold py-3 rounded-lg hover:bg-blue-700 transition-colors"
          >
            Send Message
          </button>
        </form>

        <div className="mt-10 text-center text-gray-300">
          <p>Email: mustafo09react@gmail.com</p>
          <p>Phone: +998-( 91 )-193-08-61</p>
          <p>Address: O'zbekistan, Jizzax, Zarbdor, Mustaqillik 62-uy</p>
        </div>
      </div>
    </div>
  );
};

export default Contactcom;
