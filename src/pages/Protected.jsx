import { Link } from "react-router-dom";
import { HeartOff, MapPin, Mail } from "lucide-react";
import { useFavorites } from "../context/FavoritesContext.jsx";
import { readMessages } from "../utils/messages.js";
import { useEffect, useState } from "react";

const ProtectedPage = () => {
  const { favorites, toggleFavorite } = useFavorites();
  const [messages, setMessages] = useState(() => readMessages());

  useEffect(() => {
    const sync = () => setMessages(readMessages());
    window.addEventListener("messagesUpdated", sync);
    return () => window.removeEventListener("messagesUpdated", sync);
  }, []);

  return (
    <div className="max-w-6xl mx-auto px-6 py-16">
      <div className="mb-8">
        <h1 className="text-3xl md:text-4xl font-black">My List</h1>
        <p className="text-slate-500 dark:text-slate-400 mt-2">
          Your saved properties appear here.
        </p>
      </div>

      {favorites.length === 0 ? (
        <div className="bg-white dark:bg-slate-900 border border-gray-100 dark:border-slate-800 rounded-3xl p-10 text-center">
          <p className="text-slate-600 dark:text-slate-400">No saved properties yet.</p>
          <Link
            to="/services"
            className="inline-block mt-4 px-6 py-3 rounded-xl bg-green-500 text-white font-semibold hover:bg-green-600 transition"
          >
            Browse Properties
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {favorites.map((item) => (
            <div
              key={item.id}
              className="bg-white dark:bg-slate-900 border border-gray-100 dark:border-slate-800 rounded-2xl overflow-hidden shadow-sm"
            >
              <img src={item.image} alt={item.title} className="w-full h-44 object-cover" />
              <div className="p-4">
                <h3 className="font-bold text-slate-900 dark:text-slate-100 truncate">
                  {item.title}
                </h3>
                <div className="text-xs text-slate-500 dark:text-slate-400 mt-1 flex items-center gap-1">
                  <MapPin size={12} /> {item.location || "Unknown"}
                </div>
                <div className="flex items-center justify-between mt-4">
                  <span className="text-green-600 font-black">{item.price}</span>
                  <button
                    onClick={() => toggleFavorite(item)}
                    className="inline-flex items-center gap-2 text-sm text-red-500 hover:text-red-600"
                  >
                    <HeartOff size={16} />
                    Remove
                  </button>
                </div>
                <Link
                  to={`/details/${item.id}`}
                  className="mt-4 inline-block text-sm font-semibold text-blue-600 hover:underline"
                >
                  View Details
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}

      <div className="mt-16">
        <h2 className="text-2xl font-bold">Messages</h2>
        <p className="text-slate-500 dark:text-slate-400 mt-1">
          Messages sent from Contact page and Property details.
        </p>

        {messages.length === 0 ? (
          <div className="mt-6 bg-white dark:bg-slate-900 border border-gray-100 dark:border-slate-800 rounded-3xl p-8 text-center">
            <p className="text-slate-600 dark:text-slate-400">No messages yet.</p>
          </div>
        ) : (
          <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
            {messages.map((m) => (
              <div key={m.id} className="bg-white dark:bg-slate-900 border border-gray-100 dark:border-slate-800 rounded-2xl p-6">
                <div className="flex items-center gap-2 text-slate-700 dark:text-slate-200 font-semibold">
                  <Mail size={16} />
                  {m.name}
                </div>
                <div className="text-xs text-slate-500 dark:text-slate-400 mt-1">{m.email}</div>
                {m.phone && <div className="text-xs text-slate-500 dark:text-slate-400 mt-1">{m.phone}</div>}
                {m.agentName && (
                  <div className="text-xs text-slate-500 dark:text-slate-400 mt-2">
                    Agent: {m.agentName}
                  </div>
                )}
                {m.propertyTitle && (
                  <div className="text-xs text-slate-500 dark:text-slate-400 mt-2">
                    Property: {m.propertyTitle}
                  </div>
                )}
                <p className="text-sm text-slate-700 dark:text-slate-300 mt-3">{m.message}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default ProtectedPage;
