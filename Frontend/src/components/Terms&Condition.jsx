import React from "react";

const TermsandCondition = () => {
  return (
    <div className="bg-gray-50 min-h-screen p-8">
      {/* Heading */}
      <h1 className="text-4xl font-bold text-center text-red-600 mb-8">
        Terms & Conditions
      </h1>

      <div className="max-w-4xl mx-auto bg-white p-8 rounded-2xl shadow-md space-y-6">
        {/* Introduction */}
        <section>
          <h2 className="text-2xl font-semibold text-gray-800 mb-3">
            Introduction
          </h2>
          <p className="text-gray-600 leading-relaxed">
            Welcome to <span className="font-semibold">Pizza Paradise</span>!  
            By accessing or ordering from our website, you agree to the following
            terms and conditions. Please read them carefully before placing an
            order.
          </p>
        </section>

        {/* Orders */}
        <section>
          <h2 className="text-2xl font-semibold text-gray-800 mb-3">
            Orders & Payments
          </h2>
          <ul className="list-disc list-inside text-gray-600 leading-relaxed space-y-2">
            <li>All prices are listed in INR and are inclusive of applicable taxes.</li>
            <li>Orders are confirmed only after successful payment or COD acceptance.</li>
            <li>We reserve the right to cancel any order due to unforeseen circumstances.</li>
          </ul>
        </section>

        {/* Delivery */}
        <section>
          <h2 className="text-2xl font-semibold text-gray-800 mb-3">
            Delivery Policy
          </h2>
          <ul className="list-disc list-inside text-gray-600 leading-relaxed space-y-2">
            <li>Estimated delivery time is 30–45 minutes within our service areas.</li>
            <li>Delivery may be delayed due to weather, traffic, or high demand.</li>
            <li>Customers must provide accurate delivery details to avoid delays.</li>
          </ul>
        </section>

        {/* Refund & Cancellation */}
        <section>
          <h2 className="text-2xl font-semibold text-gray-800 mb-3">
            Refund & Cancellation
          </h2>
          <p className="text-gray-600 leading-relaxed">
            Once the order is prepared or dispatched, cancellation is not allowed.  
            Refunds are only applicable if:
          </p>
          <ul className="list-disc list-inside text-gray-600 leading-relaxed mt-2 space-y-2">
            <li>You receive the wrong order.</li>
            <li>The food is not delivered within the promised time (except delays beyond our control).</li>
            <li>There are valid quality concerns, reviewed on a case-by-case basis.</li>
          </ul>
        </section>

        {/* Usage of Website */}
        <section>
          <h2 className="text-2xl font-semibold text-gray-800 mb-3">
            Usage of Website
          </h2>
          <ul className="list-disc list-inside text-gray-600 leading-relaxed space-y-2">
            <li>Users must not misuse the website for fraudulent activities.</li>
            <li>Content, images, and logos are property of Pizza Paradise.</li>
            <li>Unauthorized reproduction of our content is strictly prohibited.</li>
          </ul>
        </section>

        {/* Contact */}
        <section>
          <h2 className="text-2xl font-semibold text-gray-800 mb-3">
            Contact Us
          </h2>
          <p className="text-gray-600 leading-relaxed">
            For any concerns regarding our terms, feel free to reach us:
          </p>
          <p className="mt-2">
            📍 123 Pizza Street, Food City, India <br />
            📞 +91 98765 43210 <br />
            📧 support@pizzaparadise.com
          </p>
        </section>

        {/* Last Updated */}
        <p className="text-sm text-gray-500 mt-8 text-center">
          Last Updated: August 2025
        </p>
      </div>
    </div>
  );
};

export default TermsandCondition;
