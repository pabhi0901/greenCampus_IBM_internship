import { Link } from 'react-router-dom';
import { ArrowRight, Leaf, Droplets, Zap, Trash2, Globe, Building2, Sun } from 'lucide-react';

const sdgCards = [
  {
    number: '11',
    title: 'Sustainable Cities',
    description: 'Make cities inclusive, safe, resilient and sustainable for all students and staff.',
    icon: Building2,
    color: 'from-orange-500/20 to-orange-600/5',
    border: 'border-orange-500/20',
    iconColor: 'text-orange-400',
    bg: 'bg-orange-500/20',
  },
  {
    number: '12',
    title: 'Responsible Consumption',
    description: 'Ensure sustainable consumption and production patterns across campus facilities.',
    icon: Globe,
    color: 'from-yellow-500/20 to-yellow-600/5',
    border: 'border-yellow-500/20',
    iconColor: 'text-yellow-400',
    bg: 'bg-yellow-500/20',
  },
  {
    number: '13',
    title: 'Climate Action',
    description: 'Take urgent action to combat climate change through data-driven campus management.',
    icon: Sun,
    color: 'from-green-500/20 to-green-600/5',
    border: 'border-green-500/20',
    iconColor: 'text-green-400',
    bg: 'bg-green-500/20',
  },
];

const features = [
  {
    icon: Droplets,
    title: 'Water Conservation',
    description: 'AI detects and categorizes water waste complaints instantly.',
    color: 'text-blue-400',
    bg: 'bg-blue-500/20',
  },
  {
    icon: Zap,
    title: 'Energy Efficiency',
    description: 'Track and resolve energy wastage issues with smart insights.',
    color: 'text-yellow-400',
    bg: 'bg-yellow-500/20',
  },
  {
    icon: Trash2,
    title: 'Waste Management',
    description: 'Monitor waste-related complaints and measure improvement.',
    color: 'text-purple-400',
    bg: 'bg-purple-500/20',
  },
  {
    icon: Leaf,
    title: 'Green Analytics',
    description: 'Beautiful dashboards quantifying your campus\'s environmental impact.',
    color: 'text-green-400',
    bg: 'bg-green-500/20',
  },
];

const Home = () => {
  return (
    <div className="page-wrapper overflow-x-hidden">
      {/* Hero Section */}
      <section className="hero-gradient relative min-h-[80vh] flex flex-col items-center justify-center text-center py-16 px-4">
        {/* Floating decorative circles */}
        <div className="absolute top-20 left-10 w-64 h-64 bg-green-500/5 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-20 right-10 w-80 h-80 bg-emerald-500/5 rounded-full blur-3xl pointer-events-none" />

        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-green-500/10 border border-green-500/20 text-green-400 text-sm font-medium mb-6 animate-fade-in">
          <div className="w-2 h-2 bg-green-400 rounded-full pulse-glow" />
          AI-Powered Sustainability Platform
        </div>

        {/* Title */}
        <h1 className="text-5xl md:text-7xl font-black mb-6 leading-tight animate-slide-up">
          <span className="gradient-text-white">Green</span>
          <span className="gradient-text">Campus</span>
          <span className="block text-white mt-2 text-4xl md:text-5xl font-bold">AI</span>
        </h1>

        {/* Subtitle */}
        <p className="text-green-300/80 text-lg md:text-xl max-w-2xl mb-10 leading-relaxed animate-slide-up">
          Transforming sustainability complaints into{' '}
          <span className="text-green-400 font-semibold">actionable environmental insights</span>{' '}
          using the power of Artificial Intelligence.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-wrap gap-4 justify-center animate-slide-up">
          <Link
            to="/submit"
            id="hero-report-btn"
            className="btn-primary flex items-center gap-2 text-base px-8 py-4"
          >
            Report an Issue
            <ArrowRight size={18} />
          </Link>
          <Link
            to="/dashboard"
            id="hero-dashboard-btn"
            className="btn-secondary flex items-center gap-2 text-base px-8 py-4"
          >
            View Dashboard
          </Link>
        </div>

        {/* Stats Row */}
        <div className="flex flex-wrap gap-8 justify-center mt-16 animate-fade-in">
          {[
            { label: 'Complaints Tracked', value: 'Real-time' },
            { label: 'AI Categories', value: '5+' },
            { label: 'SDGs Addressed', value: '3' },
            { label: 'Impact Metrics', value: 'Live' },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <p className="text-2xl font-bold gradient-text">{stat.value}</p>
              <p className="text-green-500/70 text-xs mt-1">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 px-4">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold gradient-text-white mb-3">How It Works</h2>
            <p className="text-green-500/70 text-sm max-w-xl mx-auto">
              Submit a complaint, our AI analyzes it instantly and generates actionable insights
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {features.map((feature, i) => (
              <div key={i} className="glass-card-hover p-5 text-center group">
                <div className={`w-12 h-12 rounded-xl ${feature.bg} flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300`}>
                  <feature.icon size={22} className={feature.color} />
                </div>
                <h3 className="text-green-100 font-semibold text-sm mb-2">{feature.title}</h3>
                <p className="text-green-500/60 text-xs leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SDG Section */}
      <section className="py-16 px-4">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold gradient-text-white mb-3">Supporting the SDGs</h2>
            <p className="text-green-500/70 text-sm max-w-xl mx-auto">
              GreenCampus AI directly contributes to the UN Sustainable Development Goals
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {sdgCards.map((sdg) => (
              <div
                key={sdg.number}
                className={`glass-card-hover p-6 bg-gradient-to-br ${sdg.color} border ${sdg.border}`}
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className={`w-12 h-12 rounded-xl ${sdg.bg} flex items-center justify-center`}>
                    <sdg.icon size={22} className={sdg.iconColor} />
                  </div>
                  <div>
                    <p className="text-xs text-green-500 font-semibold">SDG</p>
                    <p className={`text-2xl font-black ${sdg.iconColor}`}>{sdg.number}</p>
                  </div>
                </div>
                <h3 className="text-green-100 font-bold mb-2">{sdg.title}</h3>
                <p className="text-green-400/60 text-xs leading-relaxed">{sdg.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-16 px-4">
        <div className="max-w-3xl mx-auto">
          <div className="glass-card p-10 text-center bg-gradient-to-br from-green-500/10 to-emerald-500/5 border-green-500/30 glow-green">
            <Leaf size={40} className="text-green-400 mx-auto mb-4 animate-float" />
            <h2 className="text-3xl font-bold text-green-100 mb-3">
              Make Your Campus Greener
            </h2>
            <p className="text-green-400/70 text-sm mb-8 max-w-md mx-auto">
              Every report matters. Join the movement to create a sustainable campus for future generations.
            </p>
            <Link
              to="/submit"
              id="cta-report-btn"
              className="btn-primary inline-flex items-center gap-2 text-base px-8 py-4"
            >
              Report an Issue Now
              <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
