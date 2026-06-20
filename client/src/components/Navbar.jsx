import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ChevronRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';

const routeMap = {
  '/':         'Home',
  '/submit':   'Report Issue',
  '/history':  'My Reports',
  '/dashboard':'Dashboard',
  '/manage':   'Manage',
  '/insights': 'Insights',
};

const Navbar = ({ onMenuToggle, sidebarOpen }) => {
  const location = useLocation();
  const { user } = useAuth();

  const pageTitle = routeMap[location.pathname] || 'GreenCampus AI';

  const getInitials = () => {
    if (!user?.name) return 'GC';
    const parts = user.name.trim().split(/\s+/);
    return parts.length >= 2
      ? (parts[0][0] + parts[1][0]).toUpperCase()
      : user.name.slice(0, 2).toUpperCase();
  };

  return (
    <header
      className="sticky top-0 z-40 flex items-center justify-between px-4 md:px-6 py-3.5"
      style={{
        background: 'rgba(7,17,11,0.85)',
        backdropFilter: 'blur(24px) saturate(160%)',
        WebkitBackdropFilter: 'blur(24px) saturate(160%)',
        borderBottom: '1px solid rgba(34,197,94,0.06)',
      }}
    >
      {/* Left — menu + breadcrumb */}
      <div className="flex items-center gap-3">
        <button
          id="menu-toggle-btn"
          onClick={onMenuToggle}
          aria-label="Toggle menu"
          className="p-2 rounded-xl transition-all duration-200 text-green-600 hover:text-green-300 md:hidden"
          style={{ background: 'rgba(34,197,94,0.05)', border: '1px solid rgba(34,197,94,0.08)' }}
        >
          {sidebarOpen ? <X size={18} /> : <Menu size={18} />}
        </button>

        {/* Breadcrumb */}
        <nav className="flex items-center gap-2" aria-label="Breadcrumb">
          <span className="text-xs text-green-700" style={{ fontFamily: 'Inter, sans-serif' }}>
            GreenCampus
          </span>
          <ChevronRight size={12} className="text-green-800" />
          <motion.span
            key={location.pathname}
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25 }}
            className="text-xs font-semibold text-green-400"
            style={{ fontFamily: 'Inter, sans-serif' }}
          >
            {pageTitle}
          </motion.span>
        </nav>
      </div>

      {/* Right — CTA + avatar */}
      <div className="flex items-center gap-3">
        {user?.role !== 'admin' && (
          <Link
            to="/submit"
            id="nav-submit-btn"
            className="hidden sm:flex btn-primary text-xs py-2 px-5"
          >
            + Report Issue
          </Link>
        )}

        {/* Avatar */}
        <div
          title={user ? `${user.name} (${user.role})` : 'Guest'}
          className="w-8 h-8 rounded-xl flex items-center justify-center font-bold text-xs text-white shrink-0"
          style={{
            background: 'linear-gradient(135deg, #22c55e, #10b981)',
            boxShadow: '0 0 16px rgba(34,197,94,0.25), 0 0 0 2px rgba(34,197,94,0.08)',
            fontFamily: 'Inter, sans-serif',
          }}
        >
          {getInitials()}
        </div>
      </div>
    </header>
  );
};

export default Navbar;
