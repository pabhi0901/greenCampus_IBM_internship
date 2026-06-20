import { useState } from 'react';
import { useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';

const pageVariants = {
  initial: { opacity: 0, y: 16 },
  enter:   { opacity: 1, y: 0, transition: { duration: 0.4, ease: [0.16, 1, 0.3, 1] } },
  exit:    { opacity: 0, y: -8, transition: { duration: 0.2 } },
};

/**
 * MainLayout - wraps all pages with Navbar + Sidebar + page transition
 */
const MainLayout = ({ children }) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const location = useLocation();

  return (
    <div className="flex h-screen overflow-hidden" style={{ background: 'var(--color-bg)' }}>

      {/* Sidebar */}
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      {/* Main area */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden relative">
        {/* Ambient background orbs (fixed, behind content) */}
        <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
          <div
            className="absolute rounded-full animate-wind"
            style={{
              width: 600, height: 500,
              top: '-10%', left: '10%',
              background: 'radial-gradient(circle, rgba(34,197,94,0.045) 0%, transparent 70%)',
              filter: 'blur(40px)',
            }}
          />
          <div
            className="absolute rounded-full animate-organic"
            style={{
              width: 500, height: 600,
              bottom: '-5%', right: '-5%',
              background: 'radial-gradient(circle, rgba(16,185,129,0.035) 0%, transparent 70%)',
              filter: 'blur(60px)',
            }}
          />
          <div
            className="absolute rounded-full"
            style={{
              width: 300, height: 300,
              top: '50%', left: '40%',
              background: 'radial-gradient(circle, rgba(132,204,22,0.02) 0%, transparent 70%)',
              filter: 'blur(40px)',
            }}
          />
          {/* Subtle grid */}
          <div className="absolute inset-0 bg-grid opacity-50" />
        </div>

        <Navbar
          onMenuToggle={() => setSidebarOpen((prev) => !prev)}
          sidebarOpen={sidebarOpen}
        />

        <main className="flex-1 overflow-y-auto overflow-x-hidden relative z-10">
          <AnimatePresence mode="wait">
            <motion.div
              key={location.pathname}
              variants={pageVariants}
              initial="initial"
              animate="enter"
              exit="exit"
              style={{ minHeight: '100%' }}
            >
              {children}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>
    </div>
  );
};

export default MainLayout;
