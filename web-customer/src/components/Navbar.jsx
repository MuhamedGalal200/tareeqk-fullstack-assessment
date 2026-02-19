import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Menu, X, LogOut, User, LayoutDashboard, PlusCircle, ClipboardList } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import toast from "react-hot-toast";

const Navbar = () => {
  const [user, setUser] = useState(null);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    // Initial check
    const checkAuth = () => {
      const stored = localStorage.getItem("user");
      if (stored) {
        setUser(JSON.parse(stored));
      } else {
        setUser(null);
      }
    };

    checkAuth();

    // Listen for custom auth events
    window.addEventListener("auth-change", checkAuth);
    return () => window.removeEventListener("auth-change", checkAuth);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("token");
    
    // Dispatch auth change event
    window.dispatchEvent(new Event("auth-change"));
    
    setUser(null);
    setIsMenuOpen(false);
    toast.success("Logged out successfully");
    navigate("/login");
  };

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  return (
    <nav className="bg-white/80 backdrop-blur-md shadow-sm sticky top-0 z-50 border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="flex-shrink-0 flex items-center gap-2" onClick={() => setIsMenuOpen(false)}>
            <img
              src="https://s3.us-west-2.amazonaws.com/royoorders2.0-assets/prods/LTzBW4fQ9xXK2iG1SjWatbp9TWoTtzQNhZzAQkN2.png"
              alt="Tareeqk Logo"
              className="h-8 w-auto"
            />
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-6">
            {user ? (
              <>
                <Link
                
                  to="/CreateRequest"
                  className="text-gray-600 hover:text-blue-600 font-medium transition-colors flex items-center gap-1"
                >
                   <PlusCircle className="w-4 h-4" /> New Request
                </Link>
                <Link
                  to="/MyRequests"
                  className="text-gray-600 hover:text-blue-600 font-medium transition-colors flex items-center gap-1"
                >
                  <ClipboardList className="w-4 h-4" /> My Requests
                </Link>
                <div className="flex items-center gap-4 pl-6 border-l border-gray-200">
                  <div className="flex items-center gap-2 text-gray-700">
                    <div className="bg-blue-100 p-1.5 rounded-full">
                      <User className="w-4 h-4 text-blue-600" />
                    </div>
                    <span className="font-medium">{user.name}</span>
                  </div>
                  <button
                    onClick={handleLogout}
                    className="flex items-center gap-2 text-gray-500 hover:text-red-600 transition-colors"
                    title="Log Out"
                  >
                    <LogOut className="w-5 h-5" />
                  </button>
                </div>
              </>
            ) : (
              <div className="flex items-center gap-4">
                <Link
                  to="/login"
                  className="text-gray-600 hover:text-blue-600 font-medium transition-colors"
                >
                  Log In
                </Link>
                <Link
                  to="/register"
                  className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors shadow-sm font-medium"
                >
                  Sign Up
                </Link>
              </div>
            )}
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={toggleMenu}
              className="text-gray-600 hover:text-blue-600 focus:outline-none"
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-t border-gray-100 overflow-hidden"
          >
            <div className="px-4 pt-2 pb-6 space-y-4">
              {user ? (
                <>
                  <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                    <div className="bg-blue-100 p-2 rounded-full">
                      <User className="w-5 h-5 text-blue-600" />
                    </div>
                    <div>
                      <p className="font-semibold text-gray-800">{user.name}</p>
                      <p className="text-xs text-gray-500">{user.email}</p>
                    </div>
                  </div>
                   <Link
                    to="/CreateRequest"
                    onClick={() => setIsMenuOpen(false)}
                    className="flex items-center gap-3 text-gray-600 hover:text-blue-600 py-2 border-b border-gray-100"
                  >
                    <PlusCircle className="w-5 h-5" /> New Request
                  </Link>
                  <Link
                    to="/MyRequests"
                    onClick={() => setIsMenuOpen(false)}
                    className="flex items-center gap-3 text-gray-600 hover:text-blue-600 py-2 border-b border-gray-100"
                  >
                    <ClipboardList className="w-5 h-5" /> My Requests
                  </Link>
                  <button
                    onClick={handleLogout}
                    className="flex items-center gap-3 text-red-600 w-full py-2 font-medium hover:bg-red-50 rounded-lg transition-colors"
                  >
                    <LogOut className="w-5 h-5" /> Log Out
                  </button>
                </>
              ) : (
                <div className="flex flex-col gap-3">
                  <Link
                    to="/login"
                    onClick={() => setIsMenuOpen(false)}
                    className="block w-full text-center py-2.5 text-gray-600 font-medium hover:bg-gray-50 rounded-lg"
                  >
                    Log In
                  </Link>
                  <Link
                    to="/register"
                    onClick={() => setIsMenuOpen(false)}
                    className="block w-full text-center py-2.5 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 shadow-md"
                  >
                    Sign Up
                  </Link>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
