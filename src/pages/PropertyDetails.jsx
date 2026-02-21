import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import Swal from "sweetalert2";
import {
  Bath,
  BedDouble,
  Car,
  DollarSign,
  DoorOpen,
  Droplets,
  Dumbbell,
  Building2,
  Hash,
  Heart,
  Home,
  MapPin,
  Ruler,
  Shield,
  Snowflake,
  Wifi,
} from "lucide-react";
import { getServicesList } from "../utils/servicesContent.js";
import { useFavorites } from "../context/FavoritesContext.jsx";
import { saveMessage } from "../utils/messages.js";

const PropertyDetails = () => {
  const { id } = useParams();
  const [items, setItems] = useState(() => getServicesList());
  const item = items.find((m) => m.id === parseInt(id, 10) || m.id === id);
  const [mainImage, setMainImage] = useState(item?.image);
  const { toggleFavorite, isFavorite } = useFavorites();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleContact = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      Swal.fire({
        icon: "error",
        title: "Iska hubi...",
        text: "Fadlan buuxi dhammaan meelaha muhiimka ah!",
        confirmButtonColor: "#1e3a8a",
      });
      return;
    }

    saveMessage({
      source: "property",
      propertyId: item.id,
      propertyTitle: item.title,
      name: formData.name,
      email: formData.email,
      phone: formData.phone,
      message: formData.message,
    });

    Swal.fire({
      title: "Farriintaada waa la diray!",
      text: `Mahadsanid ${formData.name}, waad diray fariintada.`,
      icon: "success",
      confirmButtonColor: "#1e3a8a",
      timer: 3000,
    });

    setFormData({ name: "", email: "", phone: "", message: "" });
  };

  useEffect(() => {
    const sync = () => setItems(getServicesList());
    window.addEventListener("servicesUpdated", sync);
    return () => window.removeEventListener("servicesUpdated", sync);
  }, []);

  useEffect(() => {
    if (item?.image) setMainImage(item.image);
  }, [item]);

  if (!item) return <div className="p-10 text-center">Guri lama helin...</div>;
  const gallery =
    Array.isArray(item.gallery) && item.gallery.length > 0
      ? item.gallery
      : item.gallery
      ? [item.gallery]
      : [];

  const overviewItems = [
    { label: "ID NO.", value: `G${item.id}`, Icon: Hash },
    { label: "Type", value: "Residential", Icon: Home },
    { label: "Rooms", value: "10", Icon: DoorOpen },
    { label: "Bedrooms", value: item.beds, Icon: BedDouble },
    { label: "Bath", value: item.baths, Icon: Bath },
    { label: "Purpose", value: item.category || "For Sale", Icon: DollarSign },
    { label: "Sqft", value: item.sqft, Icon: Ruler },
    { label: "Parking", value: "Yes", Icon: Car },
    { label: "Elevator", value: "No", Icon: Building2 },
    { label: "Internet", value: "Yes", Icon: Wifi },
  ];

  const amenities = [
    { name: "24/7 Security", Icon: Shield },
    { name: "Swimming Pool", Icon: Droplets },
    { name: "Private Gym", Icon: Dumbbell },
    { name: "High-Speed Wifi", Icon: Wifi },
    { name: "Parking Space", Icon: Car },
    { name: "Central Cooling", Icon: Snowflake },
  ];

  return (
    <div className="bg-gray-50 dark:bg-slate-950 min-h-screen font-sans">
      <div className="max-w-7xl mx-auto p-4 text-sm text-gray-500 dark:text-slate-400 flex items-center gap-2">
        <Link to="/" className="hover:text-blue-600 transition">Home</Link> /
        <Link to="/services" className="hover:text-blue-600 transition">Properties</Link> /
        <span className="text-gray-800 dark:text-slate-100 font-medium">{item.title}</span>
      </div>

      <div className="max-w-7xl mx-auto px-4 pb-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold text-slate-900 dark:text-slate-100">{item.title}</h1>
            <div className="flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400 mt-2">
              <MapPin size={14} /> {item.location}
            </div>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-xl font-black text-blue-900 dark:text-blue-200">{item.price}</span>
            <button
              type="button"
              onClick={() => toggleFavorite(item)}
              className="flex items-center gap-2 px-4 py-2 rounded-full border border-gray-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-sm font-semibold hover:bg-gray-50 dark:hover:bg-slate-800 transition"
            >
              <Heart
                size={16}
                className={isFavorite(item.id) ? "text-red-500" : "text-gray-400"}
                fill={isFavorite(item.id) ? "currentColor" : "none"}
              />
              {isFavorite(item.id) ? "Saved" : "Save"}
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-3 gap-8 pb-20">
        <div className="lg:col-span-2 space-y-8">
          {/* A. Hero Image & Gallery */}
          <div className="space-y-4">
            <div className="relative rounded-3xl overflow-hidden shadow-xl bg-white dark:bg-slate-900 group">
              <img src={mainImage} className="w-full h-[500px] object-cover" alt="Main" />
            </div>

            <div className="flex gap-4 overflow-x-auto py-2 no-scrollbar">
              {(gallery.length > 0 ? gallery : [item.image]).map((img, index) => (
                <img
                  key={index}
                  src={img}
                  onClick={() => setMainImage(img)}
                  className={`w-32 h-24 object-cover rounded-2xl cursor-pointer border-2 transition-all shadow-sm ${
                    mainImage === img ? "border-blue-600 scale-105" : "border-transparent opacity-80"
                  }`}
                  alt="Thumbnail"
                />
              ))}
            </div>
          </div>

          {/* B. Overview Section */}
          <div className="bg-white dark:bg-slate-900 p-8 rounded-3xl shadow-sm border border-gray-100 dark:border-slate-800">
            <h2 className="text-xl font-bold text-slate-900 dark:text-slate-100 mb-8">Overview</h2>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-y-10 gap-x-6">
              {overviewItems.map(({ label, value, Icon }) => (
                <OverviewItem key={label} label={label} value={value} Icon={Icon} />
              ))}
            </div>
          </div>

          {/* Description */}
          <div className="bg-white dark:bg-slate-900 p-8 rounded-3xl shadow-sm border border-gray-100 dark:border-slate-800">
            <h2 className="text-xl font-bold text-slate-900 dark:text-slate-100 mb-4">Description</h2>
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              {item.description || "No description available for this property."}
            </p>
          </div>

          {/* C. Amenities Section */}
          <div className="bg-white dark:bg-slate-900 p-8 rounded-3xl shadow-sm border border-gray-100 dark:border-slate-800">
            <h2 className="text-xl font-bold text-slate-900 dark:text-slate-100 mb-6 flex items-center gap-2">
              <span className="text-blue-600">Highlights</span> Property Amenities
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-y-5 gap-x-4">
              {amenities.map(({ name, Icon }) => (
                <div key={name} className="flex items-center gap-3 p-3 rounded-2xl hover:bg-gray-50 dark:hover:bg-slate-800 transition border border-transparent hover:border-gray-100 dark:hover:border-slate-800">
                  <Icon size={18} className="text-blue-600" />
                  <span className="text-gray-600 dark:text-slate-300 text-[13px] font-medium">{name}</span>
                </div>
              ))}
            </div>
          </div>

          {/* D. Property Video */}
          {item.videoUrl && (
            <div className="bg-white dark:bg-slate-900 p-8 rounded-3xl shadow-sm border border-gray-100 dark:border-slate-800">
              <h2 className="text-xl font-bold text-slate-900 dark:text-slate-100 mb-6">Property Video</h2>
              <div className="relative aspect-video rounded-3xl overflow-hidden shadow-2xl bg-black">
                <iframe
                  className="absolute top-0 left-0 w-full h-full z-10"
                  src={item.videoUrl}
                  title="Property Video"
                  frameBorder="0"
                  allowFullScreen
                ></iframe>
              </div>
            </div>
          )}
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          <div className="bg-white dark:bg-slate-900 p-8 rounded-[40px] shadow-sm border border-gray-100 dark:border-slate-800 sticky top-4">
            <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100 mb-8 font-sans">Contact Seller</h3>
            <form onSubmit={handleContact} className="space-y-4">
              <input type="text" name="name" value={formData.name} onChange={handleChange} placeholder="Enter your name" className="w-full p-4 rounded-2xl bg-gray-50 dark:bg-slate-800 border-none outline-none focus:ring-2 focus:ring-blue-500 text-sm transition" />
              <input type="email" name="email" value={formData.email} onChange={handleChange} placeholder="Enter your email" className="w-full p-4 rounded-2xl bg-gray-50 dark:bg-slate-800 border-none outline-none focus:ring-2 focus:ring-blue-500 text-sm transition" />
              <input type="text" name="phone" value={formData.phone} onChange={handleChange} placeholder="Enter your phone number" className="w-full p-4 rounded-2xl bg-gray-50 dark:bg-slate-800 border-none outline-none focus:ring-2 focus:ring-blue-500 text-sm transition" />
              <textarea name="message" value={formData.message} onChange={handleChange} placeholder="Enter your message" rows="5" className="w-full p-4 rounded-2xl bg-gray-50 dark:bg-slate-800 border-none outline-none focus:ring-2 focus:ring-blue-500 text-sm transition resize-none"></textarea>
              <button type="submit" className="w-full bg-blue-900 text-white font-bold py-4 rounded-2xl shadow-xl hover:bg-blue-950 transition-all active:scale-95">Contact Seller</button>
            </form>

            <div className="mt-12 pt-8 border-t border-gray-100 dark:border-slate-800 space-y-6">
              <h4 className="text-xs font-bold text-gray-400 uppercase tracking-widest">Seller Info</h4>
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 bg-blue-100 rounded-2xl overflow-hidden border border-gray-100 dark:border-slate-800">
                  <img src="https://ui-avatars.com/api/?name=John+Doe&background=0D47A1&color=fff" alt="Seller" />
                </div>
                <div>
                  <p className="font-bold text-slate-900 dark:text-slate-100 text-lg">John Doe</p>
                  <p className="text-xs text-gray-400">Owner - <span className="text-blue-500">Member since 2022</span></p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const OverviewItem = ({ label, value, Icon }) => (
  <div className="flex items-start gap-3">
    <div className="p-3 bg-gray-50 dark:bg-slate-800 rounded-2xl border border-gray-100 dark:border-slate-800 shadow-sm">
      <Icon size={18} className="text-blue-600" />
    </div>
    <div className="flex flex-col">
      <span className="text-[10px] uppercase font-bold text-gray-400 tracking-wider mb-1 font-sans">{label}</span>
      <span className="text-[13px] font-bold text-slate-800 dark:text-slate-100">{value}</span>
    </div>
  </div>
);

export default PropertyDetails;
