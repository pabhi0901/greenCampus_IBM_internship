import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { motion } from 'framer-motion';
import { Mail, Lock, ArrowRight, Loader2, Eye, EyeOff } from 'lucide-react';

// Organic wind-flow SVG lines background
const WindLines = () => (
  <svg
    className="absolute inset-0 w-full h-full opacity-20"
    viewBox="0 0 600 800"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    preserveAspectRatio="xMidYMid slice"
  >
    {[
      "M-50 200 Q 150 180 300 220 T 650 200",
      "M-50 320 Q 200 290 350 340 T 650 310",
      "M-50 440 Q 100 410 300 450 T 650 430",
      "M-50 560 Q 180 530 320 570 T 650 550",
      "M-50 680 Q 150 650 300 690 T 650 670",
    ].map((d, i) => (
      <motion.path
        key={i}
        d={d}
        stroke="url(#windGrad)"
        strokeWidth="1"
        fill="none"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: [0, 0.6, 0] }}
        transition={{
          duration: 4 + i * 0.8,
          repeat: Infinity,
          delay: i * 1.2,
          ease: "easeInOut",
        }}
      />
    ))}
    <defs>
      <linearGradient id="windGrad" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stopColor="transparent" />
        <stop offset="40%" stopColor="#22c55e" />
        <stop offset="100%" stopColor="transparent" />
      </linearGradient>
    </defs>
  </svg>
);

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};
const itemVariants = {
  hidden:  { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] } },
};

const Login = () => {
  const [email, setEmail]       = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading]   = useState(false);
  const [showPass, setShowPass] = useState(false);

  const { login } = useAuth();
  const navigate  = useNavigate();
  const location  = useLocation();
  const from = location.state?.from?.pathname || '/';

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email || !password) return;
    setLoading(true);
    try {
      const userData = await login(email, password);
      navigate(userData.role === 'admin' ? '/dashboard' : from);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="min-h-screen flex overflow-hidden"
      style={{ background: 'var(--color-bg)' }}
    >
      {/* Left Panel — visual */}
      <div className="hidden lg:flex flex-col justify-between relative flex-1 overflow-hidden p-12"
        style={{
          background: 'linear-gradient(135deg, #081410 0%, #0A1C12 50%, #07130E 100%)',
          borderRight: '1px solid rgba(34,197,94,0.06)',
        }}
      >
        {/* Ambient orb */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute rounded-full"
            style={{
              width: 500, height: 500,
              top: '10%', left: '-10%',
              background: 'radial-gradient(circle, rgba(34,197,94,0.08) 0%, transparent 70%)',
              filter: 'blur(60px)',
            }} />
          <div className="absolute rounded-full animate-organic"
            style={{
              width: 400, height: 400,
              bottom: '5%', right: '-5%',
              background: 'radial-gradient(circle, rgba(16,185,129,0.06) 0%, transparent 70%)',
              filter: 'blur(50px)',
            }} />
        </div>

        <WindLines />

        {/* Top logo */}
        <div className="relative z-10 flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl flex items-center justify-center text-green-400"
            style={{
              background: 'linear-gradient(135deg, rgba(34,197,94,0.15), rgba(16,185,129,0.08))',
              border: '1px solid rgba(34,197,94,0.2)',
            }}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
              <path d="M21 3C21 3 14 3 10 7C6 11 6 18 6 18C6 18 9 18 11 16C12 15 12.5 14 13 13C14.5 13 18 12 21 9C23 7 21 3 21 3Z" fillOpacity="0.8"/>
              <path d="M6 18C4 16 3 13 3 10C3 7 5 5 5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" fill="none"/>
            </svg>
          </div>
          <span className="font-bold text-white text-sm" style={{ fontFamily: 'Syne, sans-serif' }}>
            GreenCampus AI
          </span>
        </div>

        {/* Center content */}
        <div className="relative z-10">
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3, duration: 1 }}
            className="text-xs uppercase tracking-widest text-green-600 mb-4"
            style={{ fontFamily: 'Inter, sans-serif', letterSpacing: '0.2em' }}
          >
            Future Sustainable Intelligence
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.8, ease: [0.16,1,0.3,1] }}
            className="text-5xl font-black leading-none mb-6"
            style={{
              fontFamily: 'Syne, sans-serif',
              background: 'linear-gradient(135deg, #ffffff 0%, #d1fae5 40%, #86efac 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
              letterSpacing: '-0.04em',
            }}
          >
            Your campus,<br />intelligently<br />green.
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.6 }}
            className="text-sm leading-relaxed max-w-xs"
            style={{ color: 'rgba(134,239,172,0.5)', fontFamily: 'Inter, sans-serif' }}
          >
            AI-powered sustainability tracking for modern campuses. Report, track, and resolve environmental issues in seconds.
          </motion.p>
        </div>

        {/* Bottom stats strip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.6 }}
          className="relative z-10 flex items-center gap-8"
        >
          {[
            { value: '2.4k+', label: 'Issues Resolved' },
            { value: '98%',   label: 'Response Rate'  },
            { value: 'SDG 13',label: 'Aligned'         },
          ].map((stat) => (
            <div key={stat.label}>
              <p className="text-lg font-bold text-green-300" style={{ fontFamily: 'Syne, sans-serif' }}>{stat.value}</p>
              <p className="text-xs" style={{ color: 'rgba(134,239,172,0.4)', fontFamily: 'Inter, sans-serif' }}>{stat.label}</p>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Right Panel — form */}
      <div className="flex-1 lg:max-w-md xl:max-w-lg flex flex-col justify-center px-8 md:px-12 py-12 relative"
        style={{ background: 'var(--color-bg)' }}
      >
        {/* Top mobile logo */}
        <div className="lg:hidden flex items-center gap-2 mb-10">
          <div className="w-8 h-8 rounded-xl flex items-center justify-center text-green-400"
            style={{ background: 'rgba(34,197,94,0.1)', border: '1px solid rgba(34,197,94,0.2)' }}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
              <path d="M21 3C21 3 14 3 10 7C6 11 6 18 6 18C6 18 9 18 11 16C12 15 12.5 14 13 13C14.5 13 18 12 21 9C23 7 21 3 21 3Z" fillOpacity="0.8"/>
            </svg>
          </div>
          <span className="font-bold text-white text-sm" style={{ fontFamily: 'Syne, sans-serif' }}>GreenCampus AI</span>
        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="w-full max-w-sm mx-auto"
        >
          <motion.div variants={itemVariants} className="mb-8">
            <h2 className="text-3xl font-black text-white mb-2" style={{ fontFamily: 'Syne, sans-serif', letterSpacing: '-0.03em' }}>
              Welcome back
            </h2>
            <p className="text-sm" style={{ color: 'rgba(134,239,172,0.5)', fontFamily: 'Inter, sans-serif' }}>
              Sign in to your sustainability account
            </p>
          </motion.div>

          <motion.form
            variants={itemVariants}
            onSubmit={handleSubmit}
            className="space-y-4"
          >
            {/* Email */}
            <div>
              <label htmlFor="email-input" className="block text-xs font-semibold text-green-500 mb-2 uppercase tracking-wider"
                style={{ fontFamily: 'Inter, sans-serif' }}>
                Email Address
              </label>
              <div className="relative">
                <Mail size={15} className="absolute left-4 top-1/2 -translate-y-1/2 text-green-700" />
                <input
                  id="email-input"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@campus.edu"
                  className="input-field pl-11 py-3.5"
                  disabled={loading}
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label htmlFor="password-input" className="block text-xs font-semibold text-green-500 mb-2 uppercase tracking-wider"
                style={{ fontFamily: 'Inter, sans-serif' }}>
                Password
              </label>
              <div className="relative">
                <Lock size={15} className="absolute left-4 top-1/2 -translate-y-1/2 text-green-700" />
                <input
                  id="password-input"
                  type={showPass ? 'text' : 'password'}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="input-field pl-11 pr-12 py-3.5"
                  disabled={loading}
                />
                <button
                  type="button"
                  onClick={() => setShowPass(!showPass)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-green-700 hover:text-green-400 transition-colors"
                >
                  {showPass ? <EyeOff size={15} /> : <Eye size={15} />}
                </button>
              </div>
            </div>

            {/* Submit */}
            <motion.button
              id="login-submit-btn"
              type="submit"
              disabled={loading}
              className="btn-primary w-full py-3.5 justify-center text-sm mt-2"
              whileTap={{ scale: 0.98 }}
            >
              {loading ? (
                <><Loader2 size={16} className="animate-spin" /> Signing in...</>
              ) : (
                <>Sign In <ArrowRight size={16} /></>
              )}
            </motion.button>
          </motion.form>

          <motion.div variants={itemVariants} className="mt-6 text-center">
            <p className="text-xs" style={{ color: 'rgba(134,239,172,0.4)', fontFamily: 'Inter, sans-serif' }}>
              Don't have an account?{' '}
              <Link to="/register" className="text-green-400 font-semibold hover:text-green-300 transition-colors">
                Create account
              </Link>
            </p>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
};

export default Login;
