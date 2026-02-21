// import React from 'react'

// const Services = () => {
//   return (
//     <div>Services</div>
//   )
// }

// export default Services


import React from "react";
// import FeaturedCard from "../home/featured/FeaturedCard";
import PropertyCard from '../components/PropertyCard';

const Services = () => {
  return (
    <div className="bg-gray-300 dark:bg-slate-950 min-h-screen text-white">
      {/* Hero Section yar */}
      <div className="bg-gradient-to-b from-red-900/20 to-gray-950 py-20 px-6 text-center">
        <h1 className="text-5xl font-black mb-4 uppercase tracking-tighter">
          Our <span className="text-red-600">Services</span>
        </h1>
        <p className="text-gray-400 max-w-2xl mx-auto">
                We provide high-quality services for the sale and rental of modern properties.

        </p>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-6 pb-24">
        <PropertyCard />
      </div>
    </div>
  );
};

export default Services;
