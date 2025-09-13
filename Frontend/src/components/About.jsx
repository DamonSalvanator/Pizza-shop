

import React from "react";

const About = () => {
  return (
    <div className="bg-gray-50 min-h-screen p-8">
      {/* Heading */}
      <h1 className="text-4xl font-bold text-center text-gray-800 mb-10">
        About Us
      </h1>

      {/* Our Specialty Section */}
      <section className="mb-16">
        <h2 className="text-2xl font-semibold text-gray-700 mb-4 border-l-4 border-blue-500 pl-3">
          Our Specialty
        </h2>
        <p className="text-gray-600 leading-relaxed">
          At <span className="font-semibold text-gray-800">MyRestaurant</span>,
          we specialize in delivering authentic flavors crafted with the finest
          ingredients. Our menu combines traditional recipes with modern
          creativity, offering dishes that delight both your taste buds and your
          soul.  
          <br /> <br />
          From mouth-watering starters to decadent desserts, every plate is a
          masterpiece made with love, passion, and precision. Whether you’re
          here for a casual meal or a special celebration, we ensure every bite
          becomes a memory to cherish.
        </p>
      </section>

      {/* Our Chefs Section */}
      <section>
        <h2 className="text-2xl font-semibold text-gray-700 mb-8 border-l-4 border-green-500 pl-3">
          Meet Our Chefs
        </h2>

        <div className="grid md:grid-cols-3 gap-8">
          {/* Chef 1 */}
          <div className="bg-white rounded-2xl shadow-md p-6 text-center hover:shadow-xl transition">
            <img
              src="https://via.placeholder.com/150"
              alt="Chef John"
              className="w-32 h-32 rounded-full mx-auto mb-4 object-cover"
            />
            <h3 className="text-xl font-semibold text-gray-800">Chef John</h3>
            <p className="text-gray-500">Head Chef</p>
            <p className="mt-3 text-gray-600">
              With over 15 years of culinary experience, Chef John is the
              creative force behind our innovative dishes.
            </p>
          </div>

          {/* Chef 2 */}
          <div className="bg-white rounded-2xl shadow-md p-6 text-center hover:shadow-xl transition">
            <img
              src="https://via.placeholder.com/150"
              alt="Chef Maria"
              className="w-32 h-32 rounded-full mx-auto mb-4 object-cover"
            />
            <h3 className="text-xl font-semibold text-gray-800">Chef Maria</h3>
            <p className="text-gray-500">Pastry Chef</p>
            <p className="mt-3 text-gray-600">
              Known for her delightful desserts, Chef Maria brings sweetness and
              artistry to every creation.
            </p>
          </div>

          {/* Chef 3 */}
          <div className="bg-white rounded-2xl shadow-md p-6 text-center hover:shadow-xl transition">
            <img
              src="https://via.placeholder.com/150"
              alt="Chef Liam"
              className="w-32 h-32 rounded-full mx-auto mb-4 object-cover"
            />
            <h3 className="text-xl font-semibold text-gray-800">Chef Liam</h3>
            <p className="text-gray-500">Sous Chef</p>
            <p className="mt-3 text-gray-600">
              A master of flavors, Chef Liam ensures every dish has the perfect
              balance of taste and presentation.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
