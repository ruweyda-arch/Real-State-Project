

// const Contact = () => {
//   return  <>
//     <div>Contact</div>
//     </>
  
// }

// export default Contact


 
import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt } from "react-icons/fa";
import Swal from "sweetalert2";
import { saveMessage } from "../utils/messages.js";
import { useState } from "react";

function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });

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
      source: "contact",
      name: form.name,
      email: form.email,
      message: form.message,
    });
    Swal.fire({ icon: "success", title: "Waad diray fariintada, mahadsanid!", timer: 1800, showConfirmButton: false });
    setForm({ name: "", email: "", message: "" });
  };
  return  <>
    
    <div><img className="w-[90%] h-[450px] bg-cover ml-[70px] rounded-4xl" src="https://i.pinimg.com/1200x/45/a5/f8/45a5f801191ee0a14d532f3ac05d3da0.jpg" alt="" /></div>

    <div className="container mx-auto px-6 py-16 m-[100px] text-slate-900 dark:text-slate-100">
                

      {/* Header */}
      <div className="text-center mb-16">

        <h1 className="text-3xl font-bold mb-4">Contact Us</h1>
        <p className="text-gray-600 dark:text-slate-400">
          Get in touch with us to find your dream home or ask any questions.
        </p>
      </div>

      {/* Content */}
      <div className="flex flex-col md:flex-row gap-16">

        {/* Contact Form */}
        <div className="flex-1 bg-white dark:bg-slate-900 shadow-lg rounded-2xl p-8 border border-transparent dark:border-slate-800">
          <h2 className="text-2xl font-semibold mb-6">Send Us a Message</h2>

          <form className="space-y-5" onSubmit={handleSubmit}>
            <input
              type="text"
              placeholder="Your Name"
              name="name"
              value={form.name}
              onChange={handleChange}
              className="w-full border rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-black dark:bg-slate-800 dark:border-slate-700"
            />

            <input
              type="email"
              placeholder="Your Email"
              name="email"
              value={form.email}
              onChange={handleChange}
              className="w-full border rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-black dark:bg-slate-800 dark:border-slate-700"
            />

            <textarea
              rows="5"
              placeholder="Your Message"
              name="message"
              value={form.message}
              onChange={handleChange}
              className="w-full border rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-black dark:bg-slate-800 dark:border-slate-700"
            ></textarea>

            <button
              type="submit"
              className="w-full bg-black text-white py-3 rounded-lg hover:bg-gray-800 transition"
            >
              Send Message
            </button>
          </form>
        </div>

        {/* Contact Info */}
        <div className="flex-1 space-y-8">
          <h2 className="text-2xl font-semibold">Contact Information</h2>

          <div className="flex items-center gap-4">
            <FaPhoneAlt className="text-xl" />
            <p>+252 61 000 0000</p>
          </div>

          <div className="flex items-center gap-4">
            <FaEnvelope className="text-xl" />
            <p>info@yourrealestate.com</p>
          </div>

          <div className="flex items-center gap-4">
            <FaMapMarkerAlt className="text-xl" />
            <p>Mogadishu, Somalia</p>
          </div>

          <p className="text-gray-600 dark:text-slate-400">
            Our team is always ready to help you buy, sell, or rent properties with confidence.
          </p>
        </div>
      </div>
    </div>
  </>
}

export default Contact;

 
 
