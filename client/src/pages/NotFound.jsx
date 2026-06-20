import { Link } from 'react-router-dom';
import { Home, Leaf } from 'lucide-react';

const NotFound = () => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center text-center p-8 hero-gradient">
      <div className="animate-float mb-6">
        <div className="w-24 h-24 rounded-3xl bg-green-500/20 border border-green-500/30 flex items-center justify-center mx-auto">
          <Leaf size={48} className="text-green-400" />
        </div>
      </div>

      <h1 className="text-8xl font-black gradient-text mb-4">404</h1>
      <h2 className="text-2xl font-bold text-green-100 mb-3">Page Not Found</h2>
      <p className="text-green-400/70 text-sm mb-8 max-w-md">
        Looks like this page went off the sustainability grid. Let's get you back on track!
      </p>

      <Link to="/" id="not-found-home-btn" className="btn-primary flex items-center gap-2">
        <Home size={18} />
        Go Back Home
      </Link>
    </div>
  );
};

export default NotFound;
