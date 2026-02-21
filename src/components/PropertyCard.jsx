import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Bath, BedDouble, Camera, Heart, MapPin, Ruler, Video } from "lucide-react";
import { useFavorites } from "../context/FavoritesContext.jsx";
import { getServicesList } from "../utils/servicesContent.js";

const PropertyCard = () => {
  const { toggleFavorite, isFavorite } = useFavorites();
  const [items, setItems] = useState(() => getServicesList());

  useEffect(() => {
    const sync = () => setItems(getServicesList());
    window.addEventListener("servicesUpdated", sync);
    return () => window.removeEventListener("servicesUpdated", sync);
  }, []);

  return (
    <div className="max-w-7xl mx-auto p-4">
      <h2 className="text-xl font-bold text-gray-800 dark:text-slate-100 mb-6 border-l-4 border-red-500 pl-3">
        Nearby Properties
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {items.map((item) => (
          <div
            key={item.id}
            className="bg-white dark:bg-slate-900 rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 dark:border-slate-800 p-2"
          >
            <div className="relative">
              <img src={item.image} alt={item.title} className="w-full h-40 object-cover rounded-xl" />
              <span className="absolute top-2 right-2 bg-red-500 text-white text-[9px] px-2 py-1 rounded-md uppercase font-bold">
                {item.category}
              </span>
              <div className="absolute top-2 left-2 flex gap-2 text-white text-[9px] bg-black/40 px-1.5 py-0.5 rounded">
                <span className="flex items-center gap-1">
                  <Camera size={12} /> 3
                </span>
                <span className="flex items-center gap-1">
                  <Video size={12} /> 1
                </span>
              </div>
              <button
                type="button"
                onClick={() => toggleFavorite(item)}
                className="absolute bottom-2 right-2 p-2 rounded-full bg-white/90 hover:bg-white transition"
                aria-label="Toggle favorite"
              >
                <Heart
                  size={16}
                  className={isFavorite(item.id) ? "text-red-500" : "text-gray-400 hover:text-red-400"}
                  fill={isFavorite(item.id) ? "currentColor" : "none"}
                />
              </button>
            </div>

            <div className="pt-3 px-1">
              <div className="text-gray-400 text-[10px] flex items-center mb-1">
                <MapPin size={12} className="mr-1" /> {item.location || "Location Unknown"}
              </div>
              <h3 className="text-blue-950 dark:text-slate-100 font-bold text-sm mb-2 truncate">{item.title}</h3>
              <div className="flex items-center gap-2 text-gray-400 text-[10px] mb-3">
                <span className="flex items-center gap-1">
                  <Ruler size={12} /> {item.sqft} Sqft
                </span>
                <span className="flex items-center gap-1">
                  <BedDouble size={12} /> {item.beds} Beds
                </span>
                <span className="flex items-center gap-1">
                  <Bath size={12} /> {item.baths} Baths
                </span>
              </div>
              <div className="flex justify-between items-center border-t border-gray-100 dark:border-slate-800 pt-3">
                <span className="text-blue-900 dark:text-blue-200 font-black text-sm">{item.price}</span>
                <Link to={`/details/${item.id}`} className="text-red-500 text-[10px] font-bold uppercase hover:underline">
                  Details
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PropertyCard;
