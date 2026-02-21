
// import React from "react"

// const Team = () => {
//   return (
//     <>
//       <section className='py-20 bg-slate-50 m-[100px] '>
//         <div className='max-w-7xl mx-auto px-4'>
//              <h1 className=' text-4xl text-center font-bold '>Our Featured Agents</h1>
//         <p className='text-center pb-[30px]'>Meet our team of certified professionals ready to guide you through every step of your real estate journey.</p>

//           <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12'>
//             {team.map((val, index) => (
//               <div 
//                 className='bg-white rounded-lg border border-gray-100 p-8 text-center transition-all duration-500 hover:shadow-xl hover:cursor-pointer' 
//                 key={index}
//               >
//                 {/* Listings Count Button */}
//                 <button className='bg-orange-500 text-white px-4 py-1 rounded-full text-sm font-medium mb-6'>
//                   {val.list} Listings
//                 </button>

//                 <div className='flex flex-col items-center'>
//                   {/* Image with Blue Checkmark */}
//                   <div className='relative w-[90px] h-[90px] mb-8'>
//                     <div className="absolute inset-[-15px] border-[5px] border-gray-100 rounded-full"></div>
//                     <img 
//                       src={val.cover} 
//                       alt={val.name} 
//                       className='w-full h-full rounded-full object-cover relative z-10' 
//                     />
//                     <i className='fa-solid fa-circle-check absolute top-1/2 -right-3 -translate-y-1/2 text-blue-500 text-lg z-20 bg-white rounded-full'></i>
//                   </div>

//                   {/* Address & Name */}
//                   <div className="mb-4">
//                     <div className="flex items-center justify-center text-gray-400 text-sm mb-1">
//                       <i className='fa fa-location-dot mr-2'></i>
//                       <label>{val.address}</label>
//                     </div>
//                     <h4 className="text-xl font-semibold text-slate-800">{val.name}</h4>
//                   </div>

//                   {/* Social Icons */}
//                   <ul className="flex gap-2 mb-6">
//                     {val.icon.map((icon, index) => (
//                       <li 
//                         key={index} 
//                         className="w-10 h-10 leading-10 flex items-center justify-center bg-gray-100 text-gray-500 rounded-full hover:bg-blue-500 hover:text-white transition-colors"
//                       >
//                         {icon}
//                       </li>
//                     ))}
//                   </ul>

//                   {/* Action Buttons */}
//                   <div className='flex w-full gap-3'>
//                     <button className="flex-1 bg-green-600 text-white py-3 rounded-md flex items-center justify-center gap-2 font-medium hover:bg-green-700 transition-colors">
//                       <i className='fa fa-envelope'></i>
//                       Message
//                     </button>
//                     <button className='bg-slate-800 text-white px-5 py-3 rounded-md hover:bg-black transition-colors'>
//                       <i className='fa fa-phone-alt'></i>
//                     </button>
//                   </div>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>
//     </>
//   )
// }

// export default Team









import React, { useEffect, useState } from "react"
import { BadgeCheck, Facebook, Instagram, Linkedin, Mail, MapPin, Phone, Twitter } from "lucide-react";
import Swal from "sweetalert2";
import { saveMessage } from "../../utils/messages.js";
import { getHomeSection } from "../../utils/homeContent.js";

const Team = () => {
  const [activeAgent, setActiveAgent] = useState(null);
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [items, setItems] = useState(() => getHomeSection("team"));

  useEffect(() => {
    const sync = () => setItems(getHomeSection("team"));
    window.addEventListener("homeContentUpdated", sync);
    return () => window.removeEventListener("homeContentUpdated", sync);
  }, []);

  const openModal = (agent) => {
    setActiveAgent(agent);
    setForm({ name: "", email: "", message: "" });
  };

  const closeModal = () => setActiveAgent(null);

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) {
      Swal.fire({ icon: "error", title: "Error", text: "Fadlan buuxi dhammaan meelaha." });
      return;
    }

    saveMessage({
      source: "agent",
      agentName: activeAgent?.name,
      name: form.name,
      email: form.email,
      message: form.message,
    });

    Swal.fire({
      icon: "success",
      title: "Waad diray fariintada, mahadsanid!",
      timer: 1800,
      showConfirmButton: false,
    });

    closeModal();
  };

  return (
    <>
      <section className='py-20 bg-slate-50 dark:bg-slate-950 m-[100px]'>
        <div className='max-w-7xl mx-auto px-4'>
          <h1 className='text-4xl text-center font-bold'>Our Featured Agents</h1>
          <p className='text-center pb-[30px] text-slate-600 dark:text-slate-400'>
            Meet our team of certified professionals ready to guide you through every step of your real estate journey.
          </p>

          <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12'>
            {items.map((val, index) => (
              <div 
                className='bg-white dark:bg-slate-900 rounded-lg border border-gray-100 dark:border-slate-800 p-8 text-center transition-all duration-500 hover:shadow-xl hover:cursor-pointer' 
                key={index}
              >
                {/* Listings Count Button */}
                <button className='bg-orange-500 text-white px-4 py-1 rounded-full text-sm font-medium mb-6'>
                  {val.list} Listings
                </button>

                <div className='flex flex-col items-center'>
                  {/* Image with Blue Checkmark */}
                  <div className='relative w-[90px] h-[90px] mb-8'>
                    <div className="absolute inset-[-15px] border-[5px] border-gray-100 dark:border-slate-800 rounded-full"></div>
                    <img 
                      src={val.cover} 
                      alt={val.name} 
                      className='w-full h-full rounded-full object-cover relative z-10' 
                    />
                    <BadgeCheck className="absolute top-1/2 -right-3 -translate-y-1/2 text-blue-500 w-5 h-5 z-20 bg-white rounded-full" />
                  </div>

                  {/* Address & Name */}
                  <div className="mb-4">
                    <div className="flex items-center justify-center text-gray-400 text-sm mb-1">
                      <MapPin size={14} className="mr-2" />
                      <label>{val.address}</label>
                    </div>
                    <h4 className="text-xl font-semibold text-slate-800 dark:text-slate-100">{val.name}</h4>
                  </div>

                  {/* Hardcoded Social Icons (No Map) */}
                  <ul className="flex gap-2 mb-6">
                    <li className="w-10 h-10 flex items-center justify-center bg-gray-100 text-gray-500 rounded-full hover:bg-blue-500 hover:text-white transition-colors">
                      <Facebook size={16} />
                    </li>
                    <li className="w-10 h-10 flex items-center justify-center bg-gray-100 text-gray-500 rounded-full hover:bg-blue-500 hover:text-white transition-colors">
                      <Linkedin size={16} />
                    </li>
                    <li className="w-10 h-10 flex items-center justify-center bg-gray-100 text-gray-500 rounded-full hover:bg-blue-500 hover:text-white transition-colors">
                      <Twitter size={16} />
                    </li>
                    <li className="w-10 h-10 flex items-center justify-center bg-gray-100 text-gray-500 rounded-full hover:bg-blue-500 hover:text-white transition-colors">
                      <Instagram size={16} />
                    </li>
                  </ul>

                  {/* Action Buttons */}
                  <div className='flex w-full gap-3'>
                    <button
                      onClick={() => openModal(val)}
                      className="flex-1 bg-green-600 text-white py-3 rounded-md flex items-center justify-center gap-2 font-medium hover:bg-green-700 transition-colors"
                    >
                      <Mail size={16} />
                      Message
                    </button>
                    <button className='bg-slate-800 text-white px-5 py-3 rounded-md hover:bg-black transition-colors'>
                      <Phone size={16} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {activeAgent && (
        <div className="fixed inset-0 z-[10000] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={closeModal}></div>
          <div className="bg-white dark:bg-slate-900 dark:text-slate-100 rounded-2xl shadow-2xl w-full max-w-md p-8 relative z-10">
            <button
              onClick={closeModal}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition-colors dark:text-slate-400 dark:hover:text-slate-200"
            >
              X
            </button>
            <h3 className="text-2xl font-bold mb-2">Message to {activeAgent.name}</h3>
            <p className="text-sm text-slate-500 dark:text-slate-400 mb-6">
              Send a message to this agent.
            </p>

            <form className="space-y-4" onSubmit={handleSubmit}>
              <input
                type="text"
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="Your Name"
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 outline-none dark:bg-slate-800 dark:border-slate-700"
              />
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="Your Email"
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 outline-none dark:bg-slate-800 dark:border-slate-700"
              />
              <textarea
                rows="4"
                name="message"
                value={form.message}
                onChange={handleChange}
                placeholder="Write your message..."
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 outline-none dark:bg-slate-800 dark:border-slate-700"
              ></textarea>
              <button className="w-full bg-green-600 text-white py-3 rounded-lg font-bold hover:bg-green-700 transition">
                Send Message
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  )
}

export default Team

