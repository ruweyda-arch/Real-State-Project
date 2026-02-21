import React, { useEffect, useState } from 'react'
import { getHomeSection } from '../../utils/homeContent.js'
const Featurecard = () => {
  const [items, setItems] = useState(() => getHomeSection("featured"));

  useEffect(() => {
    const sync = () => setItems(getHomeSection("featured"));
    window.addEventListener("homeContentUpdated", sync);
    return () => window.removeEventListener("homeContentUpdated", sync);
  }, []);

  return (
    <div className='m-[50px]'>
        <h1 className=' text-4xl text-center font-bold '>Featured Property Types</h1>
        <p className='text-center pb-[30px]'>Find All Type of Property.</p>
          <div className='grid grid-flow-col grid-col-5 gap-4  '>
        {items.map((items, index) => (
          <div className='shadow-[0_0_20px_0_rgba(112,121,138,0.18)] rounded-[6px] text-center p-[30px] cursor-pointer bg-white dark:bg-slate-900 dark:border dark:border-slate-800' key={index}>
            <img className='w-[65px] h-[65px] mx-auto flex items-center justify-center' src={items.cover} alt='' />
            <h4>{items.name}</h4>
            <label>{items.total}</label>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Featurecard
