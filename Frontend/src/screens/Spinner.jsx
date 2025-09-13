import React, { useEffect, useState } from "react";

const Spinner = () => {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Hide after 2 seconds
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  if (!loading) return null;

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-white z-50 transition-opacity duration-500">
      <div className="relative flex flex-col items-center">
        <img
          src="https://i.ibb.co/7VbBqfM/pizza.png"
          alt="Loading Pizza"
          className="w-24 h-24 animate-spin-slow drop-shadow-lg"
        />
        <p className="mt-3 text-lg font-semibold text-yellow-600">
          Baking your pizza...
        </p>
      </div>
    </div>
  );
};

export default Spinner;
