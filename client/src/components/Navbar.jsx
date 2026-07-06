import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FiUser, FiLogOut, FiMoon, FiSun, FiClock } from 'react-icons/fi';
import { useAuth } from '../hooks/useAuth';

/**
 * Navbar
 * ------
 * Responsive top navigation. Shows Login/Signup for guests, or a profile
 * dropdown with the user's name + logout for authenticated users.
 * Also houses the dark/light theme toggle (bonus feature).
 */
const Navbar = ({ theme, onToggleTheme }) => {
  const { user, isAuthenticated, logout } = useAuth();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    setDropdownOpen(false);
    navigate('/');
  };

  return (
    <nav className="sticky top-0 z-50 backdrop-blur-xl bg-base-900/70 border-b border-white/5">
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 font-display font-semibold text-lg">
          <FiClock className="text-accent-cyan" size={22} />
          <span>
            Chrono<span className="text-transparent bg-clip-text bg-grad-primary">Auth</span>
          </span>
        </Link>

        <div className="flex items-center gap-3">
          <button
            onClick={onToggleTheme}
            className="p-2 rounded-lg hover:bg-white/5 transition-colors"
            aria-label="Toggle theme"
          >
            {theme === 'dark' ? <FiSun size={18} /> : <FiMoon size={18} />}
          </button>

          {isAuthenticated ? (
            <div className="relative">
              <button
                onClick={() => setDropdownOpen((o) => !o)}
                className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-white/5 transition-colors"
              >
                <div className="w-8 h-8 rounded-full bg-grad-primary flex items-center justify-center text-base-950 font-semibold text-sm">
                  {user?.fullName?.charAt(0)?.toUpperCase() || <FiUser size={14} />}
                </div>
                <span className="hidden sm:inline text-sm font-medium">{user?.fullName}</span>
              </button>

              {dropdownOpen && (
                <div className="absolute right-0 mt-2 w-48 glass-card p-2 animate-fade-up">
                  <div className="px-3 py-2 text-xs text-slate-400 border-b border-white/10 mb-1">
                    {user?.email}
                  </div>
                  <button
                    onClick={handleLogout}
                    className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-sm text-stop hover:bg-white/5 transition-colors"
                  >
                    <FiLogOut size={16} /> Logout
                  </button>
                </div>
              )}
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <Link to="/login" className="btn-secondary !py-2 !px-4 text-sm">
                Log In
              </Link>
              <Link to="/signup" className="btn-primary !py-2 !px-4 text-sm">
                Sign Up
              </Link>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
