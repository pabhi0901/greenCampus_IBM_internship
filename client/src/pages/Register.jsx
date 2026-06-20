import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { motion } from 'framer-motion';
import { User, Mail, Lock, ArrowRight, Loader2, Eye, EyeOff } from 'lucide-react';

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.09 } },
};
const itemVariants = {
  hidden:  { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] } },
};

// Password strength meter
const PasswordStrength = ({ password }) => {
  const getStrength = () => {
    if (!password) return 0;
    let score = 0;
    if (password.length >= 6)  score++;
    if (password.length >= 10) score++;
    if (/[A-Z]/.test(password)) score++;
    if (/[0-9]/.test(password)) score++;
    if (/[^A-Za-z0-9]/.test(password)) score++;
    return score;
  };
  const strength = getStrength();
  const labels  = ['', 'Weak', 'Fair', 'Good', 'Strong', 'Excellent'];
  const colors  = ['', '#ef4444', '#f97316', '#eab308', '#22c55e', '#10b981'];

  if (!password) return null;

  return (
    <div className="mt-2">
      <div className="flex gap-1 mb-1">
        {[1,2,3,4,5].map((i) => (
          <div
            key={i}
            className="flex-1 h-1 rounded-full transition-all duration-400"
            style={{
              background: i <= strength ? colors[strength] : 'rgba(34,197,94,0.08)',
              boxShadow: i <= strength && strength >= 4 ? `0 0 6px ${colors[strength]}60` : 'none',
            }}
          />
        ))}
      </div>
      <p className="text-xs" style={{ color: colors[strength] || 'transparent', fontFamily: 'Inter, sans-serif' }}>
        {labels[strength]}
      </p>
    </div>
  );
};

const Register = () => {
  const [name,     setName]     = useState('');
  const [email,    setEmail]    = useState('');
  const [password, setPassword] = useState('');
  const [loading,  setLoading]  = useState(false);
  const [showPass, setShowPass] = useState(false);

  const { register } = useAuth();
  const navigate     = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name || !email || !password) return;
    setLoading(true);
    try {
      await register(name, email, password, 'student');
      navigate('/');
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
      {/* Left visual panel */}
      <div className="hidden lg:flex flex-col justify-between relative flex-1 overflow-hidden p-12"
        style={{
          background: 'linear-gradient(135deg, #081410 0%, #0A1C12 50%, #07130E 100%)',
          borderRight: '1px solid rgba(34,197,94,0.06)',
        }}
      >
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute rounded-full animate-organic"
            style={{
              width: 500, height: 600,
              top: '20%', left: '-15%',
              background: 'radial-gradient(circle, rgba(34,197,94,0.07) 0%, transparent 70%)',
              filter: 'blur(60px)',
            }} />
          <div className="absolute rounded-full animate-wind"
            style={{
              width: 350, height: 350,
              bottom: '10%', right: '10%',
              background: 'radial-gradient(circle, rgba(132,204,22,0.05) 0%, transparent 70%)',
              filter: 'blur(40px)',
            }} />
        </div>

        {/* Grid overlay */}
        <div className="absolute inset-0 bg-grid opacity-30 pointer-events-none" />

        {/* Logo */}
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
          <span className="font-bold text-white text-sm" style={{ fontFamily: 'Syne, sans-serif' }}>GreenCampus AI</span>
        </div>

        {/* Center content */}
        <div className="relative z-10">
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="text-xs uppercase tracking-widest text-green-600 mb-4"
            style={{ fontFamily: 'Inter, sans-serif', letterSpacing: '0.2em' }}
          >
            Join the Movement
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
            Make your<br />campus<br />greener.
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="text-sm leading-relaxed max-w-xs"
            style={{ color: 'rgba(134,239,172,0.5)', fontFamily: 'Inter, sans-serif' }}
          >
            One account. Full access to AI-powered issue reporting, real-time status tracking, and sustainability insights.
          </motion.p>
        </div>

        {/* Bottom features */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="relative z-10 space-y-3"
        >
          {[
            'Gemini AI analyzes your report instantly',
            'Track resolution status in real-time',
            'Campus-wide sustainability insights',
          ].map((feat, i) => (
            <div key={i} className="flex items-center gap-3">
              <div className="w-5 h-5 rounded-full flex items-center justify-center shrink-0"
                style={{ background: 'rgba(34,197,94,0.12)', border: '1px solid rgba(34,197,94,0.2)' }}>
                <div className="w-1.5 h-1.5 rounded-full bg-green-400" />
              </div>
              <span className="text-xs" style={{ color: 'rgba(134,239,172,0.5)', fontFamily: 'Inter, sans-serif' }}>
                {feat}
              </span>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Right form panel */}
      <div className="flex-1 lg:max-w-md xl:max-w-lg flex flex-col justify-center px-8 md:px-12 py-12 relative"
        style={{ background: 'var(--color-bg)' }}
      >
        {/* Mobile logo */}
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
              Create account
            </h2>
            <p className="text-sm" style={{ color: 'rgba(134,239,172,0.5)', fontFamily: 'Inter, sans-serif' }}>
              Join thousands of students making campuses sustainable
            </p>
          </motion.div>

          <motion.form variants={itemVariants} onSubmit={handleSubmit} className="space-y-4">
            {/* Name */}
            <div>
              <label htmlFor="name-input" className="block text-xs font-semibold text-green-500 mb-2 uppercase tracking-wider"
                style={{ fontFamily: 'Inter, sans-serif' }}>
                Full Name
              </label>
              <div className="relative">
                <User size={15} className="absolute left-4 top-1/2 -translate-y-1/2 text-green-700" />
                <input
                  id="name-input"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Jane Smith"
                  className="input-field pl-11 py-3.5"
                  disabled={loading}
                />
              </div>
            </div>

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
                  placeholder="Min 6 characters"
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
              <PasswordStrength password={password} />
            </div>

            <motion.button
              id="register-submit-btn"
              type="submit"
              disabled={loading}
              className="btn-primary w-full py-3.5 justify-center text-sm mt-2"
              whileTap={{ scale: 0.98 }}
            >
              {loading ? (
                <><Loader2 size={16} className="animate-spin" /> Creating Account...</>
              ) : (
                <>Create Account <ArrowRight size={16} /></>
              )}
            </motion.button>
          </motion.form>

          <motion.div variants={itemVariants} className="mt-6 text-center">
            <p className="text-xs" style={{ color: 'rgba(134,239,172,0.4)', fontFamily: 'Inter, sans-serif' }}>
              Already have an account?{' '}
              <Link to="/login" className="text-green-400 font-semibold hover:text-green-300 transition-colors">
                Sign in
              </Link>
            </p>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
};

export default Register;
