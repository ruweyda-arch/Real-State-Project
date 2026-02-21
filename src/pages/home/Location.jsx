import React, { useEffect, useState } from 'react'
import { getHomeSection } from '../../utils/homeContent.js'



const Location = () => {
  const [items, setItems] = useState(() => getHomeSection("location"));

  useEffect(() => {
    const sync = () => setItems(getHomeSection("location"));
    window.addEventListener("homeContentUpdated", sync);
    return () => window.removeEventListener("homeContentUpdated", sync);
  }, []);

  return (
    <>
      <section className='py-20 bg-gray-50 dark:bg-slate-950 m-[100px]'>
        <div className='max-w-7xl mx-auto px-4'>
          <h1 className='text-4xl text-center font-bold' >Explore By Location</h1>
          <p className='text-center pt-[30px] text-slate-600 dark:text-slate-400'>Discover premium real estate opportunities across the most sought-after neighborhoods <br /> and strategic business hubs.</p>
          <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12'>
            {items.map((item, index) => (
              <div className='relative rounded-lg overflow-hidden group cursor-pointer' key={index}>
                {/* Image */}
                <img 
                  src={item.cover} 
                  alt={item.name} 
                  className="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-110"
                />
                
                {/* Overlay */}
                <div className='absolute inset-0 flex flex-col items-center justify-center text-white z-20'>
                  {/* The semi-transparent dark box inside the overlay */}
                  <div className="absolute inset-0 bg-slate-900/30 m-5 rounded-lg border border-white/10"></div>
                  
                  <div className="relative z-30 text-center">
                    <h5 className='text-xl font-semibold mb-2'>{item.name}</h5>
                    <div className='flex gap-4 text-sm opacity-90'>
                      <label>{item.Villas} Villas</label>
                      <label>{item.Offices} Offices</label>
                      <label>{item.Apartments} Apartments</label>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}

export default Location
