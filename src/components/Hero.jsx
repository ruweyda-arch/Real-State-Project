import React, { useState } from 'react';
import { Search, MapPin } from "lucide-react";

// RELIABLE HD IMAGE SOURCE
const getHDImage = (type, index) => {
  const images = {
    apartment: [
      "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1493809842364-78817add7ffb?auto=format&fit=crop&w=800&q=80"
    ],
    villa: [
      "https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1600585154340-be6199f7d009?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1600607687940-477a63bd39d8?auto=format&fit=crop&w=800&q=80"
    ],
    office: [
      "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1431540015161-0bf868a2d407?auto=format&fit=crop&w=800&q=80"
    ]
  };
  return images[type][index % 3];
};

const generateData = () => {
  const cities = ['london', 'dubai', 'new-york', 'london-premium'];
  const types = ['apartment', 'villa', 'office'];
  const prices = ['0-5000', '5000-20000', '20000+'];
  const data = [];
  let id = 1;

  cities.forEach(city => {
    types.forEach(type => {
      prices.forEach(price => {
        // Generate 3 properties for every possible combination
        for (let i = 0; i < 3; i++) {
          data.push({
            id: id++,
            city: city,
            propertyType: type,
            priceRange: price,
            status: i === 1 ? "For Sale" : "For Rent",
            price:
              price === '0-5000'
                ? `$${2100 + i * 500}`
                : price === '5000-20000'
                ? `$${8500 + i * 2000}`
                : `$${30000 + i * 8000}`,
            title: `${city.replace('-', ' ').toUpperCase()} ${type.toUpperCase()} PREMIER ${i + 1}`,
            img: getHDImage(type, i)
          });
        }
      });
    });
  });
  return data;
};

const ALL_PROPERTIES = generateData();

const Hero = () => {
  const [filters, setFilters] = useState({ city: '', propertyType: '', priceRange: '' });
  const [results, setResults] = useState([]);
  const [hasSearched, setHasSearched] = useState(false);

  const handleChange = (e) => {
    setFilters({ ...filters, [e.target.name]: e.target.value });
  };

  const handleSearch = (e) => {
    e.preventDefault();
    setHasSearched(true);
    const filtered = ALL_PROPERTIES.filter(item => {
      const matchCity = filters.city === '' || item.city === filters.city;
      const matchType = filters.propertyType === '' || item.propertyType === filters.propertyType;
      const matchPrice = filters.priceRange === '' || item.priceRange === filters.priceRange;
      return matchCity && matchType && matchPrice;
    });
    setResults(filtered);
  };

  return (
    <div className="w-full bg-white">
      {/* HERO SECTION */}
      <section className="bg-[url('../../public/images/banner.png')] bg-no-repeat bg-center bg-cover min-h-[80vh] w-full flex items-center justify-center relative">
        <div className="absolute inset-0 bg-black/40"></div>
        <div className='max-w-7xl mx-auto px-6 w-full relative z-10'>
          <div className="text-white text-center mb-10">
            <h1 className='text-5xl md:text-7xl font-black mb-4 drop-shadow-lg'>Search Your Next Home</h1>
            <p className='text-lg md:text-xl opacity-90'>Exclusive properties in the world's most iconic cities.</p>
          </div>

          <form onSubmit={handleSearch} className='flex flex-wrap items-center bg-white rounded-2xl shadow-2xl p-3 md:flex-nowrap gap-2'>
            <div className='w-full p-4 border-b md:border-b-0 md:border-r border-gray-100'>
              <label className="text-[10px] font-black text-green-600 uppercase tracking-widest block mb-1">City</label>
              <select name="city" value={filters.city} onChange={handleChange} className="w-full text-gray-800 font-bold focus:outline-none bg-transparent appearance-none">
                <option value="">All Locations</option>
                <option value="london">London</option>
                <option value="dubai">Dubai</option>
                <option value="new-york">New York</option>
                <option value="london-premium">London Premium</option>
              </select>
            </div>

            <div className='w-full p-4 border-b md:border-b-0 md:border-r border-gray-100'>
              <label className="text-[10px] font-black text-green-600 uppercase tracking-widest block mb-1">Property Type</label>
              <select name="propertyType" value={filters.propertyType} onChange={handleChange} className="w-full text-gray-800 font-bold focus:outline-none bg-transparent appearance-none">
                <option value="">All Types</option>
                <option value="apartment">Apartment</option>
                <option value="villa">Villa</option>
                <option value="office">Office</option>
              </select>
            </div>

            <div className='w-full p-4 border-b md:border-b-0 md:border-r border-gray-100'>
              <label className="text-[10px] font-black text-green-600 uppercase tracking-widest block mb-1">Budget</label>
              <select name="priceRange" value={filters.priceRange} onChange={handleChange} className="w-full text-gray-800 font-bold focus:outline-none bg-transparent appearance-none">
                <option value="">Any Budget</option>
                <option value="0-5000">$0 - $5,000</option>
                <option value="5000-20000">$5,000 - $20,000</option>
                <option value="20000+">$20,000+</option>
              </select>
            </div>

            <button type="submit" className='w-full md:w-auto p-5 bg-green-500 text-white rounded-xl hover:bg-green-600 transition-all flex justify-center items-center shadow-lg active:scale-95'>
              <Search size={28} />
            </button>
          </form>
        </div>
      </section>

      {/* RESULTS GRID */}
      <div className="max-w-7xl mx-auto px-6 py-20">
        {hasSearched && (
          <>
            <div className="mb-10 flex items-center justify-between">
              <h2 className="text-3xl font-black text-gray-900 uppercase tracking-tight">
                Found <span className="text-green-500">{results.length}</span> Results
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
              {results.map((item) => (
                <div key={item.id} className="group bg-white rounded-[40px] overflow-hidden shadow-sm hover:shadow-2xl border border-gray-50 transition-all duration-500">
                  <div className="relative h-72 overflow-hidden">
                    {/* STATUS TAG */}
                    <div className={`absolute top-6 left-6 z-10 px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest shadow-md ${
                      item.status === "For Rent" ? "bg-orange-500 text-white" : "bg-blue-600 text-white"
                    }`}>
                      {item.status}
                    </div>
                    <img src={item.img} alt={item.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                    <div className="absolute bottom-6 right-6 bg-white/95 backdrop-blur px-5 py-2 rounded-2xl shadow-xl">
                      <span className="text-2xl font-black text-gray-900">{item.price}</span>
                    </div>
                  </div>

                  <div className="p-8">
                    <div className="flex items-center text-green-600 font-bold text-xs uppercase tracking-widest mb-3">
                      <MapPin size={16} className="mr-2" /> {item.city.replace('-', ' ')}
                    </div>
                    <h3 className="text-2xl font-black text-gray-900 leading-tight mb-6 uppercase tracking-tighter">
                      {item.title}
                    </h3>
                    <div className="flex justify-between items-center border-t border-gray-100 pt-6">
                      <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">{item.propertyType}</span>
                      <button className="bg-gray-900 text-white px-8 py-3 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-green-500 transition-all shadow-md">
                        Explore
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default Hero;
