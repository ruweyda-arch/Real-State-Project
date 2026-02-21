
import React, { useEffect, useState } from "react"
import { Heart, MapPin } from "lucide-react";
import { useFavorites } from "../../context/FavoritesContext.jsx";
import { getHomeSection } from "../../utils/homeContent.js";
const RecentCard = () => {
  const { toggleFavorite, isFavorite } = useFavorites();
  const [items, setItems] = useState(() => getHomeSection("list"));

  useEffect(() => {
    const sync = () => setItems(getHomeSection("list"));
    window.addEventListener("homeContentUpdated", sync);
    return () => window.removeEventListener("homeContentUpdated", sync);
  }, []);

  return (
    <>
      {/* grid3 and mtop conversion */}
      <div className='m-[100px]'>
         <h1 className=' text-4xl text-center font-bold '>Recent Property Listed</h1>
        <p className='text-center pb-[30px] text-slate-600 dark:text-slate-400'>Explore our newest hand-picked properties available in your favorite locations..</p>
      <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12'>
        {items.map((val, index) => {
          const { cover, category, location, name, price, type } = val
          return (
            <div className='bg-white dark:bg-slate-900 shadow-lg rounded-lg overflow-hidden border border-transparent dark:border-slate-800' key={index}>
              <div className='w-full'>
                <img src={cover} alt={name} className="w-full h-full object-cover" />
              </div>
              
              {/* Padding: 30px (p-7.5 approx p-8) */}
              <div className='p-8'>
                <div className='flex justify-between items-center mb-4'>
                  {/* Category Logic */}
                  <span 
                    className={`px-4 py-1 rounded-sm font-semibold text-xs inline-block ${
                      category === "For Sale" 
                      ? "bg-green-100 text-green-500" 
                      : "bg-orange-100 text-orange-500"
                    }`}
                  >
                    {category}
                  </span>
                  <button
                    type="button"
                    onClick={() => toggleFavorite(val)}
                    className="p-2 rounded-full hover:bg-red-50 transition"
                    aria-label="Toggle favorite"
                  >
                    <Heart
                      size={20}
                      className={isFavorite(val.id) ? "text-red-500" : "text-gray-300 hover:text-red-400"}
                      fill={isFavorite(val.id) ? "currentColor" : "none"}
                    />
                  </button>
                </div>
                
                <h4 className="text-lg font-bold text-slate-800 dark:text-slate-100">{name}</h4>
                <p className="text-slate-500 dark:text-slate-400 mt-2 flex items-center gap-2">
                  <MapPin size={16} className="text-slate-400" /> {location}
                </p>
              </div>

              {/* Bottom Button Area */}
              <div className='flex justify-between items-center border-t border-slate-100 dark:border-slate-800 px-8 py-3'>
                <div className="flex items-center gap-2">
                  <button className='bg-[#25b579] text-white px-4 py-2 rounded font-bold text-lg'>
                    {price}
                  </button> 
                  <label className="text-slate-400 text-sm italic">/sqft</label>
                </div>
                <span className="text-slate-600 dark:text-slate-300 font-medium capitalize">{type}</span>
              </div>
            </div>
          )
        })}
      </div>

      </div>
    </>
  )
}

export default RecentCard
