import { MapPin, Calendar, Image } from 'lucide-react';
import PriorityBadge from './PriorityBadge';
import CategoryBadge from './CategoryBadge';

/**
 * Complaint Card Component
 * Displays a complaint summary in a glassmorphism card
 */
const ComplaintCard = ({ complaint, actions, id }) => {
  const {
    title, description, location, category, priority, status, createdAt, image
  } = complaint;

  const statusStyles = {
    Pending: 'status-pending',
    'In Progress': 'status-progress',
    Resolved: 'status-resolved',
  };

  const formattedDate = new Date(createdAt).toLocaleDateString('en-IN', {
    day: '2-digit', month: 'short', year: 'numeric',
  });

  return (
    <div id={id} className="glass-card-hover p-5 flex flex-col gap-3 animate-slide-up">
      {/* Header */}
      <div className="flex items-start justify-between gap-2">
        <h3 className="text-green-100 font-semibold text-sm leading-snug line-clamp-2 flex-1">
          {title}
        </h3>
        <span className={`shrink-0 px-2.5 py-1 rounded-full text-xs font-semibold ${statusStyles[status] || 'status-pending'}`}>
          {status}
        </span>
      </div>

      {/* Description */}
      <p className="text-green-400/70 text-xs leading-relaxed line-clamp-2">
        {description}
      </p>

      {/* Image thumbnail */}
      {image && (
        <div className="flex items-center gap-1.5 text-green-500 text-xs">
          <Image size={12} />
          <span>Photo attached</span>
        </div>
      )}

      {/* Badges */}
      <div className="flex flex-wrap gap-2">
        <CategoryBadge category={category} />
        <PriorityBadge priority={priority} />
      </div>

      {/* Meta */}
      <div className="flex items-center justify-between text-xs text-green-600 border-t border-green-500/10 pt-3">
        <span className="flex items-center gap-1">
          <MapPin size={11} />
          {location}
        </span>
        <span className="flex items-center gap-1">
          <Calendar size={11} />
          {formattedDate}
        </span>
      </div>

      {/* Actions */}
      {actions && (
        <div className="flex gap-2 flex-wrap">
          {actions}
        </div>
      )}
    </div>
  );
};

export default ComplaintCard;
