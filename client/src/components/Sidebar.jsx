import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Home, PlusCircle, ClipboardList, LayoutDashboard,
  Settings, BarChart3, X, LogOut, ShieldCheck, User, Code2
} from 'lucide-react';

// Leaf SVG logo - organic, no emojis
const LeafLogo = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path
      d="M21 3C21 3 14 3 10 7C6 11 6 18 6 18C6 18 9 18 11 16C12 15 12.5 14 13 13C14.5 13 18 12 21 9C23 7 21 3 21 3Z"
      fill="currentColor" fillOpacity="0.8"
    />
    <path d="M6 18C4 16 3 13 3 10C3 7 5 5 5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
  </svg>
);

const Sidebar = ({ isOpen, onClose }) => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    onClose();
    navigate('/login');
  };

  const getNavItems = () => {
    const baseItems = [
      { to: '/insights', icon: BarChart3, label: 'Insights', id: 'nav-insights' },
      { to: '/contact', icon: Code2, label: 'Meet Developers', id: 'nav-developers' },
    ];

    if (user?.role === 'admin') {
      return [
        { to: '/dashboard', icon: LayoutDashboard, label: 'Dashboard', id: 'nav-dashboard' },
        { to: '/manage', icon: Settings, label: 'Manage', id: 'nav-manage' },
        ...baseItems,
      ];
    }

    return [
      { to: '/', icon: Home, label: 'Home', id: 'nav-home' },
      { to: '/submit', icon: PlusCircle, label: 'Report Issue', id: 'nav-submit' },
      { to: '/history', icon: ClipboardList, label: 'My Reports', id: 'nav-history' },
      ...baseItems,
    ];
  };

  const navItems = getNavItems();
  const isAdmin = user?.role === 'admin';

  const sidebarVariants = {
    hidden: { x: -280 },
    visible: { x: 0, transition: { type: 'spring', stiffness: 300, damping: 30 } },
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -16 },
    visible: (i) => ({
      opacity: 1, x: 0,
      transition: { delay: i * 0.06, type: 'spring', stiffness: 300, damping: 24 }
    }),
  };

  const SidebarContent = () => (
    <aside
      className="flex flex-col h-full relative overflow-hidden"
      style={{
        background: 'linear-gradient(180deg, #0A1810 0%, #081411 50%, #070F0C 100%)',
        borderRight: '1px solid rgba(34,197,94,0.08)',
      }}
    >
      {/* Ambient glow orbs inside sidebar */}
      <div className="absolute top-0 left-0 w-40 h-40 rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(34,197,94,0.06) 0%, transparent 70%)' }} />
      <div className="absolute bottom-32 right-0 w-32 h-32 rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(16,185,129,0.04) 0%, transparent 70%)' }} />

      {/* Logo */}
      <div className="relative z-10 flex items-center justify-between px-6 pt-7 pb-6">
        <div className="flex items-center gap-3">
          <div className="relative">
            <div className="w-10 h-10 rounded-2xl flex items-center justify-center text-green-400"
              style={{
                background: 'linear-gradient(135deg, rgba(34,197,94,0.15) 0%, rgba(16,185,129,0.08) 100%)',
                border: '1px solid rgba(34,197,94,0.2)',
                boxShadow: '0 0 20px rgba(34,197,94,0.1)',
              }}>
              <LeafLogo />
            </div>
            {/* Pulse ring */}
            <span className="absolute inset-0 rounded-2xl border border-green-400/20 animate-ping" style={{ animationDuration: '3s' }} />
          </div>
          <div>
            <h2 className="font-heading font-800 text-white text-sm" style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700, letterSpacing: '-0.02em' }}>
              GreenCampus
            </h2>
            <p className="text-xs font-medium" style={{ color: 'rgba(134,239,172,0.4)', fontFamily: 'Inter, sans-serif' }}>
              Sustainability AI
            </p>
          </div>
        </div>
        <button
          onClick={onClose}
          className="md:hidden p-1.5 rounded-xl text-green-600 hover:text-green-400 transition-colors"
          style={{ background: 'rgba(34,197,94,0.05)' }}
        >
          <X size={15} />
        </button>
      </div>

      {/* Divider */}
      <div className="mx-6 mb-6" style={{ height: '1px', background: 'linear-gradient(90deg, transparent, rgba(34,197,94,0.12), transparent)' }} />

      {/* Role label */}
      <div className="px-6 mb-3">
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full w-fit"
          style={{
            background: isAdmin ? 'rgba(239,68,68,0.06)' : 'rgba(34,197,94,0.06)',
            border: isAdmin ? '1px solid rgba(239,68,68,0.12)' : '1px solid rgba(34,197,94,0.1)',
          }}>
          {isAdmin ? <ShieldCheck size={11} className="text-red-400" /> : <User size={11} className="text-green-500" />}
          <span className="text-xs font-semibold tracking-wide"
            style={{ color: isAdmin ? '#fca5a5' : 'rgba(134,239,172,0.6)', fontFamily: 'Inter, sans-serif' }}>
            {isAdmin ? 'Admin Panel' : 'Student'}
          </span>
        </div>
      </div>

      {/* Navigation */}
      <nav className="px-4 flex-1 space-y-1 relative z-10">
        {navItems.map(({ to, icon: Icon, label, id }, i) => (
          <motion.div key={to} custom={i} variants={itemVariants} initial="hidden" animate="visible">
            <NavLink
              to={to}
              id={id}
              onClick={onClose}
              end={to === '/'}
              className={({ isActive }) =>
                `group flex items-center gap-3 px-4 py-3 rounded-2xl text-sm font-medium relative overflow-hidden transition-all duration-300 ${
                  isActive
                    ? 'text-white'
                    : 'text-green-600 hover:text-green-300'
                }`
              }
              style={({ isActive }) => isActive ? {
                background: 'linear-gradient(135deg, rgba(34,197,94,0.12) 0%, rgba(16,185,129,0.06) 100%)',
                border: '1px solid rgba(34,197,94,0.18)',
                boxShadow: '0 4px 20px rgba(34,197,94,0.08)',
              } : {
                background: 'transparent',
                border: '1px solid transparent',
              }}
            >
              {({ isActive }) => (
                <>
                  {/* Active left accent */}
                  {isActive && (
                    <motion.div
                      layoutId="sidebar-active"
                      className="absolute left-0 top-2 bottom-2 w-0.5 rounded-full"
                      style={{ background: 'linear-gradient(180deg, #4ade80, #10b981)' }}
                      transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                    />
                  )}
                  <Icon size={17}
                    className={`transition-colors duration-300 ${isActive ? 'text-green-400' : 'text-green-700 group-hover:text-green-400'}`}
                  />
                  <span className="flex-1" style={{ fontFamily: 'Inter, sans-serif', fontWeight: isActive ? 600 : 500 }}>
                    {label}
                  </span>
                  {isActive && (
                    <span className="w-1.5 h-1.5 rounded-full bg-green-400"
                      style={{ boxShadow: '0 0 8px rgba(74,222,128,0.8)' }} />
                  )}
                </>
              )}
            </NavLink>
          </motion.div>
        ))}

        {/* Logout */}
        <motion.div custom={navItems.length} variants={itemVariants} initial="hidden" animate="visible">
          <button
            id="nav-logout"
            onClick={handleLogout}
            className="group w-full flex items-center gap-3 px-4 py-3 rounded-2xl text-sm font-medium text-red-500/60 hover:text-red-400 transition-all duration-300 text-left mt-2"
            style={{ border: '1px solid transparent', fontFamily: 'Inter, sans-serif' }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = 'rgba(239,68,68,0.05)';
              e.currentTarget.style.borderColor = 'rgba(239,68,68,0.1)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = 'transparent';
              e.currentTarget.style.borderColor = 'transparent';
            }}
          >
            <LogOut size={17} className="text-red-600 group-hover:text-red-400 transition-colors" />
            <span>Logout</span>
          </button>
        </motion.div>
      </nav>

      {/* Footer */}
      <div className="relative z-10 px-5 pb-7 mt-4">
        <div className="rounded-2xl p-4 text-center"
          style={{
            background: 'linear-gradient(135deg, rgba(34,197,94,0.04), rgba(16,185,129,0.02))',
            border: '1px solid rgba(34,197,94,0.07)',
          }}>
          <p className="text-xs font-semibold text-green-600 mb-0.5" style={{ fontFamily: 'Inter, sans-serif' }}>
            Sustainability First
          </p>
          <p className="text-xs" style={{ color: 'rgba(134,239,172,0.3)', fontFamily: 'Inter, sans-serif' }}>
            SDG 11 · 12 · 13
          </p>
        </div>
      </div>
    </aside>
  );

  return (
    <>
      {/* Mobile overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 md:hidden"
            style={{ background: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(4px)' }}
            onClick={onClose}
          />
        )}
      </AnimatePresence>

      {/* Mobile sidebar (animated) */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            variants={sidebarVariants}
            initial="hidden"
            animate="visible"
            exit="hidden"
            className="fixed top-0 left-0 h-full w-64 z-50 md:hidden"
          >
            <SidebarContent />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Desktop sidebar (always visible) */}
      <div className="hidden md:block w-64 h-screen flex-shrink-0 sticky top-0">
        <SidebarContent />
      </div>
    </>
  );
};

export default Sidebar;
