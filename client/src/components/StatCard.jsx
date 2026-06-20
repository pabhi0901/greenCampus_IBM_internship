/**
 * Stat Card Component
 * Displays a metric with icon, value, label, and optional trend
 */
const StatCard = ({ icon: Icon, label, value, color = 'green', trend, id }) => {
  const colorMap = {
    green: {
      bg: 'from-green-500/10 to-green-600/5',
      border: 'border-green-500/20 hover:border-green-400/40',
      icon: 'bg-green-500/20 text-green-400',
      value: 'text-green-300',
    },
    blue: {
      bg: 'from-blue-500/10 to-blue-600/5',
      border: 'border-blue-500/20 hover:border-blue-400/40',
      icon: 'bg-blue-500/20 text-blue-400',
      value: 'text-blue-300',
    },
    yellow: {
      bg: 'from-yellow-500/10 to-yellow-600/5',
      border: 'border-yellow-500/20 hover:border-yellow-400/40',
      icon: 'bg-yellow-500/20 text-yellow-400',
      value: 'text-yellow-300',
    },
    red: {
      bg: 'from-red-500/10 to-red-600/5',
      border: 'border-red-500/20 hover:border-red-400/40',
      icon: 'bg-red-500/20 text-red-400',
      value: 'text-red-300',
    },
    purple: {
      bg: 'from-purple-500/10 to-purple-600/5',
      border: 'border-purple-500/20 hover:border-purple-400/40',
      icon: 'bg-purple-500/20 text-purple-400',
      value: 'text-purple-300',
    },
    teal: {
      bg: 'from-teal-500/10 to-teal-600/5',
      border: 'border-teal-500/20 hover:border-teal-400/40',
      icon: 'bg-teal-500/20 text-teal-400',
      value: 'text-teal-300',
    },
  };

  const c = colorMap[color] || colorMap.green;

  return (
    <div
      id={id}
      className={`glass-card-hover p-5 bg-gradient-to-br ${c.bg} border ${c.border} cursor-default`}
    >
      <div className="flex items-start justify-between mb-3">
        <div className={`w-11 h-11 rounded-xl flex items-center justify-center ${c.icon}`}>
          <Icon size={22} />
        </div>
        {trend !== undefined && (
          <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${
            trend >= 0
              ? 'bg-green-500/20 text-green-400'
              : 'bg-red-500/20 text-red-400'
          }`}>
            {trend >= 0 ? '+' : ''}{trend}%
          </span>
        )}
      </div>
      <p className={`text-2xl font-bold ${c.value} mb-1`}>{value ?? '—'}</p>
      <p className="text-sm text-green-500/70 font-medium">{label}</p>
    </div>
  );
};

export default StatCard;
