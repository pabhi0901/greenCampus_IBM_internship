/**
 * Priority Badge Component
 * Displays colored badge based on complaint priority
 */
const PriorityBadge = ({ priority }) => {
  const styles = {
    High: 'priority-high',
    Medium: 'priority-medium',
    Low: 'priority-low',
  };

  const dots = {
    High: 'bg-red-400',
    Medium: 'bg-orange-400',
    Low: 'bg-green-400',
  };

  return (
    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold ${styles[priority] || 'bg-gray-500/20 text-gray-300 border border-gray-500/30'}`}>
      <span className={`w-1.5 h-1.5 rounded-full ${dots[priority] || 'bg-gray-400'}`} />
      {priority || 'Unknown'}
    </span>
  );
};

export default PriorityBadge;
