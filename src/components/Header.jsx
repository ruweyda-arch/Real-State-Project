// // import { Link } from "react-router"


// // const Header = () => {
// //   return (
// //     <>
// //     <header className="bg-white h-[10vh] shadow-[0_5px_30px_rgba(0,22,84,0.1)] py-[15px] pb-[60px] sticky top-0 z-[99999]">
    
// //     <div className="flex justify-between px-20 py-5 h-[10vh] text-2xl ">
// //         <h1 className="text-gray-500 ">Real state</h1>
// //         <ul className="flex space-x-10 ">
// //            <Link to="/"> <li className=" ml-[30px] transition-all duration-500 font-medium hover:text-green-400">Home</li> </Link>
// //            <Link to="/about"> <li className="ml-[30px] transition-all duration-500 font-medium hover:text-green-400">About</li> </Link>
// //            <Link to="/contact"> <li className="ml-[30px] transition-all duration-500 font-medium hover:text-green-400">Contact</li> </Link>

// //         </ul>
// //         <div className="flex gap-[30px]">
// //            <h4 className="font-medium mr-5">
// //               <span>2</span> My List
// //             </h4>
// //             <button className='btn1'>
// //               <i className='fa fa-sign-out'></i> Sign In
// //             </button>
// //         </div>

// //     </div>

// //     </header>
// //     </>
// //   )
// // }

// // export default Header



// import { useState } from "react";
// import { Link } from "react-router"; // Ensure this matches your router version
// import { Menu, X, LogOut, List } from "lucide-react"; // Optional: UI icons for a better look


// const Header = () => {
//   const [isOpen, setIsOpen] = useState(false);

//   return (
//     <header className="bg-white shadow-[0_5px_30px_rgba(0,22,84,0.1)] sticky top-0 z-[99999] w-full">
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-20">
//         <div className="flex justify-between items-center h-20 md:h-24">
          
//           {/* Logo */}
//           <h1 className="text-xl md:text-2xl font-bold text-gray-700">Real Estate</h1>

//           {/* Desktop Navigation */}
//           <nav className="hidden md:flex items-center space-x-8">
//             <ul className="flex space-x-8 text-lg">
//               <Link to="/" className="transition-all duration-300 font-medium hover:text-green-500">Home</Link>
//               <Link to="/about" className="transition-all duration-300 font-medium hover:text-green-500">About</Link>
//               <Link to="/contact" className="transition-all duration-300 font-medium hover:text-green-500">Contact</Link>
//             </ul>
            
//             <div className="flex items-center gap-6 border-l pl-8 ml-4">
//               <h4 className="font-medium flex items-center gap-2">
//                 <span className="bg-green-100 text-green-600 px-2 py-0.5 rounded-full text-sm">2</span> 
//                 My List
//               </h4>
//               <button className="bg-green-500 text-white px-6 py-2 rounded-lg font-medium hover:bg-green-600 transition-colors">
//                 Sign In
//               </button>
//             </div>
//           </nav>

//           {/* Mobile Menu Button */}
//           <div className="md:hidden flex items-center">
//             <button 
//               onClick={() => setIsOpen(!isOpen)}
//               className="text-gray-600 hover:text-green-500 focus:outline-none"
//             >
//               {isOpen ? <X size={28} /> : <Menu size={28} />}
//             </button>
//           </div>
//         </div>
//       </div>

//       {/* Mobile Sidebar/Menu */}
//       <div className={`md:hidden transition-all duration-300 ease-in-out ${isOpen ? "max-h-screen opacity-100" : "max-h-0 opacity-0 overflow-hidden"}`}>
//         <div className="px-4 pt-2 pb-6 space-y-2 bg-gray-50 border-t">
//           <Link to="/" className="block px-3 py-3 text-base font-medium hover:bg-green-50 rounded-md">Home</Link>
//           <Link to="/about" className="block px-3 py-3 text-base font-medium hover:bg-green-50 rounded-md">About</Link>
//           <Link to="/contact" className="block px-3 py-3 text-base font-medium hover:bg-green-50 rounded-md">Contact</Link>
//           <hr className="my-2" />
//           <div className="flex justify-between items-center px-3 py-3">
//              <span className="font-medium">My List (2)</span>
//              <button className="text-green-600 font-bold">Sign In</button>
//           </div>
//         </div>
//       </div>
//     </header>
//   );
// };

// export default Header;


import { useState } from "react";
import { Link } from "react-router-dom";
import { Menu, X, LogIn, LogOut, User } from "lucide-react";
import DarkModeToggle from "./DarkModeToggle.jsx";
import { useFavorites } from "../context/FavoritesContext.jsx";
import { useAuth } from "../context/AuthContext.jsx";
import Swal from "sweetalert2";

const Header = () => {
  const [isOpen, setIsOpen] = useState(false); // For Mobile Menu
  const [showAuth, setShowAuth] = useState(false); // For Modal Visibility
  const [isLogin, setIsLogin] = useState(true); // Toggle Login vs Register
  const { favorites } = useFavorites();
  const { currentUser, register, login, logout } = useAuth();
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [loginRole, setLoginRole] = useState("user");

  // Function to open modal and close mobile menu
  const handleAuthOpen = () => {
    setShowAuth(true);
    setIsOpen(false);
  };

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const result = isLogin
      ? login({ email: form.email, password: form.password, role: loginRole })
      : register({ name: form.name, email: form.email, password: form.password });

    if (!result.ok) {
      Swal.fire({ icon: "error", title: "Error", text: result.message });
      return;
    }

    Swal.fire({
      icon: "success",
      title: isLogin ? "Welcome back!" : "Account created!",
      timer: 1500,
      showConfirmButton: false,
    });
    setShowAuth(false);
    setForm({ name: "", email: "", password: "" });
    setLoginRole("user");
  };

  const handleLogout = () => {
    logout();
    Swal.fire({ icon: "success", title: "Logged out", timer: 1200, showConfirmButton: false });
  };

  return (
    <>
      <header className="bg-white dark:bg-slate-900 shadow-[0_5px_30px_rgba(0,22,84,0.1)] sticky top-0 z-[9999] w-full">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
          <div className="flex justify-between items-center h-20 md:h-28">
            
            {/* Logo */}
            <h1 className="text-xl md:text-2xl font-bold text-gray-700 dark:text-slate-100">Real Estate</h1>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-6">
              <ul className="flex items-center gap-6 text-base lg:text-lg whitespace-nowrap">
                <Link to="/" className="transition-all duration-300 font-medium hover:text-green-500 dark:hover:text-green-400">Home</Link>
                <Link to="/services" className="transition-all duration-300 font-medium hover:text-green-500 dark:hover:text-green-400">Services</Link>
                <Link to="/about" className="transition-all duration-300 font-medium hover:text-green-500 dark:hover:text-green-400">About</Link>
                <Link to="/contact" className="transition-all duration-300 font-medium hover:text-green-500 dark:hover:text-green-400">Contact</Link>
                {currentUser && (
                  <>
                    <Link to="/profile" className="transition-all duration-300 font-medium hover:text-green-500 dark:hover:text-green-400">Profile</Link>
                    {currentUser.role === "admin" && (
                      <Link to="/dashboard" className="transition-all duration-300 font-medium hover:text-green-500 dark:hover:text-green-400">Dashboard</Link>
                    )}
                  </>
                )}
              </ul>
              
              <div className="flex items-center gap-4 border-l pl-6 ml-4 dark:border-slate-800 whitespace-nowrap">
                <Link
                  to="/my-list"
                  className="font-medium flex items-center gap-2 cursor-pointer hover:text-green-500 transition-colors"
                >
                  <span className="bg-green-100 text-green-600 px-2 py-0.5 rounded-full text-sm font-bold">
                    {favorites.length}
                  </span>
                  My List
                </Link>
                {currentUser ? (
                  <div className="flex items-center gap-3">
                    <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-slate-300 max-w-[140px] truncate">
                      <User size={16} />
                      <span className="truncate">{currentUser.name}</span>
                    </div>
                    <button
                      onClick={handleLogout}
                      className="border border-gray-200 dark:border-slate-800 text-gray-700 dark:text-slate-200 px-4 py-2 rounded-lg font-medium hover:bg-gray-50 dark:hover:bg-slate-800 transition-all flex items-center gap-2"
                    >
                      <LogOut size={16} /> Logout
                    </button>
                  </div>
                ) : (
                  <button 
                    onClick={handleAuthOpen}
                    className="bg-green-500 text-white px-6 py-2 rounded-lg font-medium hover:bg-green-600 transition-all flex items-center gap-2"
                  >
                    <LogIn size={18} /> Sign In
                  </button>
                )}
                <DarkModeToggle />
              </div>
            </nav>

            {/* Mobile Menu Button */}
            <div className="md:hidden flex items-center">
              <button 
                onClick={() => setIsOpen(!isOpen)}
                className="text-gray-600 hover:text-green-500 focus:outline-none dark:text-slate-200"
              >
                {isOpen ? <X size={28} /> : <Menu size={28} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Sidebar/Menu */}
        <div className={`md:hidden transition-all duration-300 ease-in-out ${isOpen ? "max-h-screen opacity-100 border-t" : "max-h-0 opacity-0 overflow-hidden"}`}>
          <div className="px-4 pt-2 pb-6 space-y-2 bg-gray-50 dark:bg-slate-900">
            <Link to="/" onClick={() => setIsOpen(false)} className="block px-3 py-3 text-base font-medium hover:bg-green-50 rounded-md dark:hover:bg-slate-800">Home</Link>
            <Link to="/services" onClick={() => setIsOpen(false)} className="block px-3 py-3 text-base font-medium hover:bg-green-50 rounded-md dark:hover:bg-slate-800">Services</Link>
            <Link to="/about" onClick={() => setIsOpen(false)} className="block px-3 py-3 text-base font-medium hover:bg-green-50 rounded-md dark:hover:bg-slate-800">About</Link>
            <Link to="/contact" onClick={() => setIsOpen(false)} className="block px-3 py-3 text-base font-medium hover:bg-green-50 rounded-md dark:hover:bg-slate-800">Contact</Link>
                {currentUser && (
                  <>
                    <Link to="/profile" onClick={() => setIsOpen(false)} className="block px-3 py-3 text-base font-medium hover:bg-green-50 rounded-md dark:hover:bg-slate-800">Profile</Link>
                    {currentUser.role === "admin" && (
                      <Link to="/dashboard" onClick={() => setIsOpen(false)} className="block px-3 py-3 text-base font-medium hover:bg-green-50 rounded-md dark:hover:bg-slate-800">Dashboard</Link>
                    )}
                  </>
                )}
            <hr className="my-2 border-gray-200 dark:border-slate-800" />
            <div className="flex justify-between items-center px-3 py-3">
              <Link to="/my-list" onClick={() => setIsOpen(false)} className="font-medium hover:text-green-500">
                My List ({favorites.length})
              </Link>
              {currentUser ? (
                <button
                  onClick={handleLogout}
                  className="text-gray-700 dark:text-slate-200 font-bold flex items-center gap-1"
                >
                  <LogOut size={18} /> Logout
                </button>
              ) : (
                <button 
                  onClick={handleAuthOpen}
                  className="text-green-600 font-bold flex items-center gap-1"
                >
                  <LogIn size={18} /> Sign In
                </button>
              )}
            </div>
            <div className="px-3 pt-2">
              <DarkModeToggle />
            </div>
          </div>
        </div>
      </header>

      {/* --- AUTH MODAL --- */}
      {showAuth && (
        <div className="fixed inset-0 z-[10000] flex items-center justify-center p-4">
          {/* Background Blur Overlay */}
          <div 
            className="absolute inset-0 bg-black/50 backdrop-blur-sm"
            onClick={() => setShowAuth(false)} 
          ></div>

          {/* Modal Content */}
          <div className="bg-white dark:bg-slate-900 dark:text-slate-100 rounded-2xl shadow-2xl w-full max-w-md p-8 relative z-10 animate-in fade-in zoom-in duration-200">
            <button 
              onClick={() => setShowAuth(false)} 
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition-colors dark:text-slate-400 dark:hover:text-slate-200"
            >
              <X size={24} />
            </button>

            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold text-gray-800 dark:text-slate-100">
                {isLogin ? "Welcome Back" : "Create Account"}
              </h2>
              <p className="text-gray-500 mt-2 dark:text-slate-400">
                {isLogin ? "Sign in to manage your properties" : "Join us to start listing your properties"}
              </p>
            </div>

            <form className="space-y-4" onSubmit={handleSubmit}>
              {isLogin && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1 dark:text-slate-200">
                    Login As
                  </label>
                  <select
                    value={loginRole}
                    onChange={(e) => setLoginRole(e.target.value)}
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 outline-none dark:bg-slate-800 dark:border-slate-700"
                  >
                    <option value="user">User</option>
                    <option value="admin">Admin</option>
                  </select>
                </div>
              )}
              {!isLogin && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1 dark:text-slate-200">Full Name</label>
                  <input
                    type="text"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="John Doe"
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 outline-none dark:bg-slate-800 dark:border-slate-700"
                  />
                </div>
              )}
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1 dark:text-slate-200">Email</label>
                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="example@mail.com"
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 outline-none dark:bg-slate-800 dark:border-slate-700"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1 dark:text-slate-200">Password</label>
                <input
                  type="password"
                  name="password"
                  value={form.password}
                  onChange={handleChange}
                  placeholder="********"
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 outline-none dark:bg-slate-800 dark:border-slate-700"
                />
              </div>

              <button className="w-full bg-green-500 text-white py-3 rounded-lg font-bold hover:bg-green-600 transform transition-active active:scale-95 shadow-lg shadow-green-200">
                {isLogin ? "Sign In" : "Register"}
              </button>
            </form>

            <div className="mt-8 text-center">
              <p className="text-gray-600">
                {isLogin ? "Don't have an account?" : "Already have an account?"}
                <button 
                  onClick={() => setIsLogin(!isLogin)} 
                  className="ml-2 text-green-600 font-bold hover:underline"
                >
                  {isLogin ? "Register here" : "Login here"}
                </button>
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Header;
