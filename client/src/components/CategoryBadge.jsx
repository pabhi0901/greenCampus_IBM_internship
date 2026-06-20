import { Droplets, Zap, Trash2, Sparkles, Building2, HelpCircle } from 'lucide-react';

/**
 * Category Badge Component
 * Displays colored badge with icon based on complaint category
 */
const CategoryBadge = ({ category }) => {
  const config = {
    'Water Waste': {
      className: 'category-water',
      icon: Droplets,
    },
    'Energy Waste': {
      className: 'category-energy',
      icon: Zap,
    },
    'Waste Management': {
      className: 'category-waste',
      icon: Trash2,
    },
    'Cleanliness Issue': {
      className: 'category-clean',
      icon: Sparkles,
    },
    'Infrastructure Damage': {
      className: 'category-infra',
      icon: Building2,
    },
    Other: {
      className: 'bg-gray-500/20 text-gray-300 border border-gray-500/30',
      icon: HelpCircle,
    },
  };

  const { className, icon: Icon } = config[category] || config['Other'];

  return (
    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold border ${className}`}>
      <Icon size={11} />
      {category || 'Unknown'}
    </span>
  );
};

export default CategoryBadge;
