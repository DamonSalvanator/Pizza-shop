// import React from 'react'

// const Contact = () => {
//   return (
//     <div>
      
//     </div>
//   )
// }

// export default Contact

import React from "react";

const Contact = () => {
  return (
    <div className="bg-gray-50 min-h-screen p-8">
      {/* Page Title */}
      <h1 className="text-4xl font-bold text-center text-red-600 mb-6">
        Contact Us
      </h1>
      <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
        Have a question, want to place an order, or just say hi?  
        We’d love to hear from you! Fill out the form below or reach us directly.
      </p>

      <div className="grid md:grid-cols-2 gap-10 max-w-6xl mx-auto">
        {/* Contact Form */}
        <div className="bg-white rounded-2xl shadow-md p-8">
          <h2 className="text-2xl font-semibold text-gray-800 mb-6">
            Send Us a Message
          </h2>
          <form className="space-y-5">
            <div>
              <label className="block text-gray-700 font-medium mb-1">
                Your Name
              </label>
              <input
                type="text"
                placeholder="Enter your name"
                className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-red-400 outline-none"
              />
            </div>
            <div>
              <label className="block text-gray-700 font-medium mb-1">
                Your Email
              </label>
              <input
                type="email"
                placeholder="Enter your email"
                className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-red-400 outline-none"
              />
            </div>
            <div>
              <label className="block text-gray-700 font-medium mb-1">
                Your Message
              </label>
              <textarea
                rows="4"
                placeholder="Write your message..."
                className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-red-400 outline-none"
              ></textarea>
            </div>
            <button
              type="submit"
              className="w-full bg-red-600 text-white font-medium py-2 rounded-lg hover:bg-red-700 transition"
            >
              Send Message
            </button>
          </form>
        </div>

        {/* Contact Info */}
        <div className="bg-white rounded-2xl shadow-md p-8">
          <h2 className="text-2xl font-semibold text-gray-800 mb-6">
            Get in Touch
          </h2>
          <p className="text-gray-600 mb-6">
            You can also reach us at our restaurant or connect through social
            media. We’re always ready to serve you the best pizza in town!
          </p>

          <div className="space-y-4">
            <p>
              <span className="font-semibold">📍 Address:</span>  
              123 Pizza Street, Food City, India
            </p>
            <p>
              <span className="font-semibold">📞 Phone:</span>  
              +91 98765 43210
            </p>
            <p>
              <span className="font-semibold">📧 Email:</span>  
              contact@pizzahutclone.com
            </p>
          </div>

          {/* Map Placeholder */}
          <div className="mt-8">
            <iframe
              title="pizza-location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d241317.1160988701!2d72.74109998047953!3d19.082197839383382!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7b63efc1d4a6d%3A0x7d36d3fef0a5ad!2sPizza%20Hut!5e0!3m2!1sen!2sin!4v1688831262784!5m2!1sen!2sin"
              width="100%"
              height="250"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              className="rounded-lg"
            ></iframe>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
