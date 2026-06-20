import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Github, Linkedin, Loader2, Code2 } from 'lucide-react';

const developersData = [
  {
    username: 'pabhi0901',
    fallbackName: 'Abhishek Pandey',
    fallbackAvatar: 'https://avatars.githubusercontent.com/u/120286392?v=4',
    linkedin: 'https://www.linkedin.com/in/abhishek-pandey-45b215296/',
    github: 'https://github.com/pabhi0901',
  },
  {
    username: 'IMSHIVAMRAJ',
    fallbackName: 'Shivam Raj Ojha',
    fallbackAvatar: 'https://avatars.githubusercontent.com/u/105151520?v=4',
    linkedin: 'https://www.linkedin.com/in/shivam-raj-ojha-1680b5284/',
    github: 'https://github.com/IMSHIVAMRAJ',
  },
  {
    username: 'sneha-bhardwaj7',
    fallbackName: 'Sneha Bhardwaj',
    fallbackAvatar: 'https://avatars.githubusercontent.com/u/125674062?v=4',
    linkedin: 'https://www.linkedin.com/in/sneha-bhardwaj-764b38290/',
    github: 'https://github.com/sneha-bhardwaj7',
  }
];

const Contact = () => {
  const [devs, setDevs] = useState([]);
  const [loadingDevs, setLoadingDevs] = useState(true);

  useEffect(() => {
    const fetchDevData = async () => {
      try {
        const fetched = await Promise.all(
          developersData.map(async (dev) => {
            try {
              const res = await fetch(`https://api.github.com/users/${dev.username}`);
              if (!res.ok) throw new Error('API error');
              const data = await res.json();
              return {
                ...dev,
                name: data.name || dev.fallbackName,
                avatar: data.avatar_url || dev.fallbackAvatar,
              };
            } catch (err) {
              return {
                ...dev,
                name: dev.fallbackName,
                avatar: dev.fallbackAvatar,
              };
            }
          })
        );
        setDevs(fetched);
      } catch (e) {
        setDevs(developersData.map(d => ({
          ...d,
          name: d.fallbackName,
          avatar: d.fallbackAvatar,
        })));
      } finally {
        setLoadingDevs(false);
      }
    };

    fetchDevData();
  }, []);

  return (
    <div className="p-6 max-w-5xl mx-auto min-h-[80vh] flex flex-col justify-center space-y-12">
      {/* Title Header */}
      <div className="text-center space-y-3">
        <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-green-500/10 text-green-400 border border-green-500/20 mb-2">
          <Code2 size={24} />
        </div>
        <h1 className="text-4xl md:text-5xl font-black font-heading text-white tracking-tight">
          Meet the <span className="text-green-400">Developers</span>
        </h1>
        <p className="text-green-100/60 max-w-xl mx-auto text-sm md:text-base leading-relaxed">
          The team behind the design, architecture, and engineering of GreenCampus AI.
        </p>
      </div>

      {loadingDevs ? (
        <div className="h-64 flex items-center justify-center">
          <Loader2 className="animate-spin text-green-400" size={32} />
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 max-w-4xl mx-auto w-full">
          {devs.map((dev, idx) => (
            <motion.div
              key={dev.username}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              className="group flex flex-col justify-between p-8 bg-gradient-to-b from-green-500/[0.08] to-green-600/[0.03] border border-green-500/15 shadow-2xl hover:border-green-400/30 transition-all duration-300 rounded-[2.5rem] text-center relative overflow-hidden"
            >
              {/* Soft decorative background orb */}
              <div className="absolute -top-10 -right-10 w-24 h-24 rounded-full pointer-events-none opacity-50"
                style={{ background: 'radial-gradient(circle, rgba(34,197,94,0.15) 0%, transparent 70%)' }} />

              <div className="space-y-6">
                {/* Profile avatar frame */}
                <div className="relative w-28 h-28 mx-auto">
                  <div className="absolute inset-0 rounded-full border-2 border-green-400/20 group-hover:scale-105 group-hover:border-green-400/40 transition-transform duration-300" />
                  <img
                    src={dev.avatar}
                    alt={dev.name}
                    className="w-full h-full object-cover rounded-full p-1.5"
                  />
                </div>

                <div className="space-y-1">
                  <h4 className="font-heading font-700 text-white text-lg group-hover:text-green-400 transition-colors">
                    {dev.name}
                  </h4>
                  <p className="text-xs text-green-400/60 font-medium">@{dev.username}</p>
                </div>
              </div>

              {/* Redirection Links */}
              <div className="flex justify-center gap-4 mt-8 pt-4 border-t border-green-500/10">
                <a
                  href={dev.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 rounded-2xl bg-green-500/5 hover:bg-green-500/15 border border-green-500/10 hover:border-green-400/30 text-green-400 transition-all hover:scale-110"
                  title="GitHub Profile"
                >
                  <Github size={20} />
                </a>
                <a
                  href={dev.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 rounded-2xl bg-green-500/5 hover:bg-green-500/15 border border-green-500/10 hover:border-green-400/30 text-green-400 transition-all hover:scale-110"
                  title="LinkedIn Profile"
                >
                  <Linkedin size={20} />
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Contact;
