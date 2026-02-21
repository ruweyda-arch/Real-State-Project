import { useAuth } from "../context/AuthContext.jsx";
import { useFavorites } from "../context/FavoritesContext.jsx";
import { LogOut, Mail, User } from "lucide-react";
import Swal from "sweetalert2";

const Profile = () => {
  const { currentUser, logout } = useAuth();
  const { favorites } = useFavorites();

  const handleLogout = () => {
    logout();
    Swal.fire({ icon: "success", title: "Logged out", timer: 1200, showConfirmButton: false });
  };

  return (
    <div className="max-w-5xl mx-auto px-6 py-16">
      <div className="bg-white dark:bg-slate-900 border border-gray-100 dark:border-slate-800 rounded-3xl p-8 shadow-sm">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div>
            <h1 className="text-3xl font-bold text-slate-900 dark:text-slate-100">Profile</h1>
            <p className="text-slate-500 dark:text-slate-400 mt-1">Your account details</p>
          </div>
          <button
            onClick={handleLogout}
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl border border-gray-200 dark:border-slate-800 text-slate-700 dark:text-slate-200 hover:bg-gray-50 dark:hover:bg-slate-800 transition"
          >
            <LogOut size={16} />
            Logout
          </button>
        </div>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="p-6 rounded-2xl bg-gray-50 dark:bg-slate-800">
            <div className="flex items-center gap-3 text-slate-700 dark:text-slate-200">
              <User size={18} />
              <span className="font-semibold">Name</span>
            </div>
            <p className="mt-2 text-slate-900 dark:text-slate-100 text-lg">
              {currentUser?.name}
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-gray-50 dark:bg-slate-800">
            <div className="flex items-center gap-3 text-slate-700 dark:text-slate-200">
              <Mail size={18} />
              <span className="font-semibold">Email</span>
            </div>
            <p className="mt-2 text-slate-900 dark:text-slate-100 text-lg">
              {currentUser?.email}
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-gray-50 dark:bg-slate-800">
            <div className="text-slate-700 dark:text-slate-200 font-semibold">Saved Properties</div>
            <p className="mt-2 text-3xl font-black text-green-600">{favorites.length}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
