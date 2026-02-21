// import React from "react"
// import { footer } from "../../data/Data"


// import { footer } from "../Data/properties"

// const Footer = () => {
//   return (
//     <>
//       {/* Contact Section */}
//       <section className='bg-[#27ae60] py-10 text-white'>
//         <div className='max-w-7xl mx-auto px-4'>
//           <div className='flex flex-col md:flex-row justify-between items-center gap-6'>
//             <div className='text-center md:text-left'>
//               <h1 className='text-3xl md:text-4xl font-bold'>Do You Have Questions?</h1>
//               <p className='mt-2 opacity-90'>We'll help you to grow your career and growth.</p>
//             </div>
//             <button className='bg-white text-[#27ae60] px-8 py-4 rounded-full font-semibold hover:bg-gray-100 transition-colors'>
//               Contact Us Today
//             </button>
//           </div>
//         </div>
//       </section>

//       {/* Main Footer */}
//       <footer className='bg-[#1d2636] pt-16 pb-12 text-white'>
//         <div className='max-w-7xl mx-auto px-4 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-10'>
          
//           {/* Logo & Subscription Box */}
//           <div className='sm:col-span-2 lg:col-span-3'>
//             <div className='max-w-md'>
//               {/* <img src='../images/logo-light.png' alt='Logo' className='w-36 mb-6' /> */}
//               <h1> Real estate</h1>
//               <h2 className='text-xl font-medium mb-4'>Do You Need Help With Anything?</h2>
//               <p className='text-gray-400 mb-6'>
//                 Receive updates, hot deals, tutorials, discounts sent straight to your inbox every month.
//               </p>

//               <div className='flex gap-2'>
//                 <input 
//                   type='text' 
//                   placeholder='Email Address' 
//                   className='w-full p-4 rounded-md text-gray-800 outline-none focus:ring-2 focus:ring-[#27ae60]'
//                 />
//                 <button className='bg-[#27ae60] px-6 py-4 rounded-md font-medium hover:bg-[#219150] transition-colors'>
//                   Subscribe
//                 </button>
//               </div>
//             </div>
//           </div>

//           {/* Dynamic Map Sections */}
//           {footer.map((val, index) => (
//             <div key={index} className='box'>
//               <h3 className='text-lg font-medium mb-8'>{val.title}</h3>
//               <ul className='space-y-4'>
//                 {val.text.map((items, i) => (
//                   <li key={i} className='text-gray-400 hover:text-white cursor-pointer transition-colors'> 
//                     {items.list} 
//                   </li>
//                 ))}
//               </ul>
//             </div>
//           ))}
//         </div>
//       </footer>

//       {/* Legal Section */}
//       <div className='bg-[#1d2636] text-center py-6 text-white/50 border-top border-white/10'>
//         <span>© 2021 RentUP. Designed By GorkCoder.</span>
//       </div>
//     </>
//   )
// }

// export default Footer





import React from "react";
import { Link } from "react-router-dom"; // Ensure react-router is installed
import { Mail } from "lucide-react"; // Optional: For a nice email icon

const footerData = [
  {
    title: "LAYOUTS",
    text: [
      { list: "Home Page", path: "/" },
      { list: "Service Page", path: "/services" },
      { list: "About Page", path: "/about" },
      { list: "Contact Page", path: "/contact" },
    ],
  },
  {
    title: "COMPANY",
    text: [
      { list: "About", path: "/about" },
      { list: "Contact Page", path: "/contact" },
    ],
  },
];

const Footer = () => {
  return (
    <>
      {/* Contact Section */}
      <section className="bg-[#27ae60] py-10 text-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="text-center md:text-left">
              <h1 className="text-3xl md:text-4xl font-bold">Do You Have Questions?</h1>
              <p className="mt-2 opacity-90">We'll help you to grow your career and growth.</p>
            </div>
            <Link to="/contact">
              <button className="bg-white text-[#27ae60] px-8 py-4 rounded-full font-semibold hover:bg-gray-100 transition-all active:scale-95">
                Contact Us Today
              </button>
            </Link>
          </div>
        </div>
      </section>

      {/* Main Footer */}
      <footer className="bg-[#1d2636] pt-16 pb-12 text-white">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-12 gap-10">
          
          {/* Logo & Subscription Box */}
          <div className="md:col-span-6">
            <div className="max-w-md">
              <h1 className="text-3xl font-bold mb-4">Real Estate</h1>
              <h2 className="text-xl font-medium mb-4">Do You Need Help With Anything?</h2>
              <p className="text-gray-400 mb-8 text-sm">
                Receive updates, hot deals, tutorials, discounts sent straight to your inbox every month.
              </p>

              {/* --- Subscription Label & Input Area --- */}
              <div className="space-y-3">
                <p className="text-[#27ae60] font-semibold text-sm uppercase tracking-wider">
                  Write your email below to subscribe:
                </p>
                
                <form className="flex flex-col sm:flex-row gap-2" onSubmit={(e) => e.preventDefault()}>
                  <div className="relative flex-1">
                    <span className="absolute inset-y-0 left-3 flex items-center text-gray-400">
                      <Mail size={18} />
                    </span>
                    <input 
                      type="email" 
                      placeholder="Enter your email address..." 
                      className="bg-white w-full p-4 pl-10 rounded-md text-gray-800 outline-none border-2 border-transparent focus:border-[#27ae60] transition-all"
                      required
                    />
                  </div>
                  <button className="bg-[#27ae60] px-8 py-4 rounded-md font-bold hover:bg-[#219150] transition-all whitespace-nowrap shadow-lg">
                    Subscribe Now
                  </button>
                </form>
              </div>
            </div>
          </div>

          {/* Dynamic Sections */}
          <div className="md:col-span-6 grid grid-cols-2 gap-8">
            {footerData.map((val, index) => (
              <div key={index}>
                <h3 className="text-lg font-bold mb-8 text-white uppercase tracking-wider border-b border-gray-700 pb-2 w-fit">
                  {val.title}
                </h3>
                <ul className="space-y-4">
                  {val.text.map((item, i) => (
                    <li key={i}>
                      <Link 
                        to={item.path} 
                        className="text-gray-400 hover:text-[#27ae60] transition-colors text-sm block"
                      >
                        {item.list}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </footer>

      {/* Legal Section */}
      <div className="bg-[#1d2636] text-center py-8 text-gray-500 border-t border-gray-800 text-sm">
        <span>(c) 2026 Real Estate. All Rights Reserved.</span>
      </div>
    </>
  );
};

export default Footer;
