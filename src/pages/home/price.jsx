import React, { useEffect, useState } from "react"
import { Check, X } from "lucide-react";
import { getHomeSection } from "../../utils/homeContent.js";
import { Link } from "react-router-dom";

const PriceCard = () => {
  const [priceData, setPriceData] = useState(() => getHomeSection("pricing"));

  useEffect(() => {
    const sync = () => setPriceData(getHomeSection("pricing"));
    window.addEventListener("homeContentUpdated", sync);
    return () => window.removeEventListener("homeContentUpdated", sync);
  }, []);

  return (
    <section className="py-20 bg-gray-50 dark:bg-slate-950 min-h-screen m-[50px]">
      <div className="max-w-7xl mx-auto px-4 text-center">
        {/* Header */}
        <div className="mb-16">
          <h2 className="text-4xl font-bold text-gray-800 dark:text-slate-100">Select Your Plan</h2>
          <p className="text-gray-500 dark:text-slate-400 mt-2">Simple pricing for every type of real estate business.</p>
        </div>

        {/* Pricing Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {priceData.map((item, index) => (
            <div 
              key={index} 
              className="bg-white dark:bg-slate-900 p-8 rounded-2xl shadow-md hover:shadow-2xl transition-all duration-300 border border-gray-100 dark:border-slate-800 flex flex-col relative"
            >
              {/* Best Value Badge */}
              {item.best && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-orange-500 text-white px-5 py-1 rounded-full text-xs font-bold uppercase tracking-widest shadow-lg">
                  {item.best}
                </div>
              )}

              {/* Plan Name & Price */}
              <div className="text-center mb-8">
                <h3 className="text-xl font-bold text-gray-700 dark:text-slate-100 mb-4">{item.plan}</h3>
                <div className="flex items-center justify-center gap-1">
                  <span className="text-2xl font-bold text-gray-400 self-start mt-2">$</span>
                  <span className="text-6xl font-black text-slate-800 dark:text-slate-100">{item.price}</span>
                </div>
                <p className="text-gray-400 text-sm mt-2">{item.ptext}</p>
              </div>

              {/* Features List */}
              <ul className="flex-grow space-y-4 mb-10">
                {item.list.map((val, i) => (
                  <li key={i} className="flex items-center gap-3">
                    <span 
                      className={`w-6 h-6 rounded-full flex items-center justify-center ${
                        val.status === "no" 
                        ? "bg-red-50 text-red-500" 
                        : "bg-green-50 text-green-600"
                      }`}
                    >
                      {val.status === "no" ? <X size={12} /> : <Check size={12} />}
                    </span>
                    <span className={`text-sm ${val.status === "no" ? "text-gray-300 line-through" : "text-gray-600 dark:text-slate-300 font-medium"}`}>
                      {val.text}
                    </span>
                  </li>
                ))}
              </ul>

              {/* Action Button */}
              <Link
                to={`/subscribe?plan=${encodeURIComponent(item.plan)}&price=${encodeURIComponent(
                  item.price
                )}`}
                className={`w-full py-4 rounded-xl font-bold transition-all transform active:scale-95 text-center ${
                  item.plan === "Standard" 
                  ? "bg-[#27ae60] text-white hover:bg-[#219150] shadow-lg shadow-green-100" 
                  : "bg-white text-[#27ae60] border-2 border-[#27ae60] hover:bg-green-50"
                }`}
              >
                Start {item.plan}
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PriceCard;
