// import React from 'react'

// const Award = () => {
//   return (
//     <div>
//         <section className='awards padding'>
//         <div className='container'>
//           <h1>Over 1,24,000+ Happy User Bieng With Us Still They Love Our Services</h1>
//           <p>Our Awards</p>

//           <div className='content grid4 mtop'>
//             {Awards.map((val, index) => (
//               <div className='box' key={index}>
//                 <div className='icon'>
//                   <span>{val.icon}</span>
//                 </div>
//                 <h1>{val.num}</h1>
//                 <p>{val.name}</p>
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>
//     </div>
//   )
// }

// export default Award


import React, { useEffect, useState } from 'react'
import { Briefcase, Heart, Lightbulb, Trophy } from "lucide-react";
import { getHomeSection } from '../../utils/homeContent.js';

const Award = () => {
  const [items, setItems] = useState(() => getHomeSection("awards"));

  useEffect(() => {
    const sync = () => setItems(getHomeSection("awards"));
    window.addEventListener("homeContentUpdated", sync);
    return () => window.removeEventListener("homeContentUpdated", sync);
  }, []);

  return (
    <section className='bg-[#122947] py-20 text-center'>
      <div className='container mx-auto px-4'>
        
        {/* Heading Section - flex-col-reverse logic */}
        <div className='flex flex-col-reverse mb-16'>
          <h1 className='text-white text-3xl font-normal mt-2'>
            Over 1,24,000+ Happy User Being With Us <br /> Still They Love Our Services
          </h1>
          <p className='text-[#27ae60] font-medium uppercase tracking-wider'>
            Our Awards
          </p>
        </div>

        {/* Grid Section (grid4) */}
        <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10'>
          {items.map((val, index) => {
            const icons = [Trophy, Briefcase, Lightbulb, Heart];
            const Icon = icons[index % icons.length];
            return (
            <div className='flex flex-col items-center' key={index}>
              {/* Icon with unique border-radius: 4% 50% */}
              <div className='w-[100px] h-[100px] flex items-center justify-center bg-white/10 rounded-[4%_50%] text-[32px] text-white mb-5 transition-transform hover:scale-105'>
                <Icon size={36} />
              </div>
              
              <h1 className='text-white text-5xl font-bold mb-2'>
                {val.num}
              </h1>
              <p className='text-gray-400 text-lg'>
                {val.name}
              </p>
            </div>
          )})}
        </div>
      </div>
    </section>
  )
}

export default Award
