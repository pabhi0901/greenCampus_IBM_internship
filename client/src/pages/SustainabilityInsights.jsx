import { useEffect } from 'react';
import { Droplets, Zap, Trash2, Leaf, TrendingUp, Award, Globe } from 'lucide-react';
import { useComplaintContext } from '../context/ComplaintContext';
import { StatSkeleton } from '../components/LoadingSkeleton';

const InsightCard = ({ icon: Icon, label, value, unit, subtext, color, id }) => {
  const colorMap = {
    blue: {
      bg: 'from-blue-500/10 to-blue-600/5',
      border: 'border-blue-500/20',
      icon: 'bg-blue-500/20 text-blue-400',
      value: 'text-blue-300',
      glow: 'shadow-blue-500/10',
    },
    yellow: {
      bg: 'from-yellow-500/10 to-yellow-600/5',
      border: 'border-yellow-500/20',
      icon: 'bg-yellow-500/20 text-yellow-400',
      value: 'text-yellow-300',
      glow: 'shadow-yellow-500/10',
    },
    purple: {
      bg: 'from-purple-500/10 to-purple-600/5',
      border: 'border-purple-500/20',
      icon: 'bg-purple-500/20 text-purple-400',
      value: 'text-purple-300',
      glow: 'shadow-purple-500/10',
    },
    green: {
      bg: 'from-green-500/10 to-green-600/5',
      border: 'border-green-500/20',
      icon: 'bg-green-500/20 text-green-400',
      value: 'text-green-300',
      glow: 'shadow-green-500/10',
    },
  };

  const c = colorMap[color] || colorMap.green;

  return (
    <div
      id={id}
      className={`glass-card-hover p-6 bg-gradient-to-br ${c.bg} border ${c.border} shadow-2xl ${c.glow}`}
    >
      <div className={`w-14 h-14 rounded-2xl ${c.icon} flex items-center justify-center mb-4`}>
        <Icon size={26} />
      </div>
      <p className={`text-4xl font-black ${c.value} mb-1`}>
        {value.toLocaleString()}
        <span className="text-lg font-semibold ml-1">{unit}</span>
      </p>
      <p className="text-green-100 font-semibold text-sm mb-1">{label}</p>
      <p className="text-green-500/60 text-xs leading-relaxed">{subtext}</p>
    </div>
  );
};

const SustainabilityInsights = () => {
  const { stats, statsLoading, fetchStats } = useComplaintContext();

  useEffect(() => {
    fetchStats();
  }, [fetchStats]);

  const water = stats?.sustainability?.waterSaved ?? 0;
  const energy = stats?.sustainability?.energySaved ?? 0;
  const waste = stats?.sustainability?.wasteImproved ?? 0;
  const totalResolved = stats?.byStatus?.resolved ?? 0;
  const total = stats?.total ?? 0;
  const resolutionRate = total > 0 ? Math.round((totalResolved / total) * 100) : 0;

  return (
    <div className="page-wrapper">
      {/* Header */}
      <div className="flex items-center gap-3 mb-4">
        <div className="w-10 h-10 rounded-xl bg-green-500/20 flex items-center justify-center">
          <Globe size={20} className="text-green-400" />
        </div>
        <div>
          <h1 className="section-title text-3xl">Sustainability Insights</h1>
          <p className="section-subtitle">Environmental impact generated from resolved complaints</p>
        </div>
      </div>

      {/* Banner */}
      <div className="glass-card p-6 mb-8 bg-gradient-to-r from-green-500/10 via-emerald-500/5 to-teal-500/10 border-green-400/20">
        <div className="flex items-center gap-3">
          <Leaf size={32} className="text-green-400 animate-float" />
          <div>
            <h2 className="text-green-100 font-bold text-lg">
              Together, we're making a difference! 🌍
            </h2>
            <p className="text-green-400/70 text-sm">
              Every resolved complaint translates into real, measurable environmental savings.
            </p>
          </div>
        </div>
      </div>

      {/* Impact Cards */}
      {statsLoading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
          {[...Array(4)].map((_, i) => <StatSkeleton key={i} />)}
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
          <InsightCard
            id="insight-water"
            icon={Droplets}
            label="Estimated Water Saved"
            value={water}
            unit="L"
            subtext={`From ${stats?.sustainability?.wasteImproved > 0 ? Math.round(water / 250) : 0} resolved water complaints × 250 liters each`}
            color="blue"
          />
          <InsightCard
            id="insight-energy"
            icon={Zap}
            label="Estimated Energy Saved"
            value={energy}
            unit="kWh"
            subtext={`From ${Math.round(energy / 10)} resolved energy complaints × 10 kWh each`}
            color="yellow"
          />
          <InsightCard
            id="insight-waste"
            icon={Trash2}
            label="Waste Issues Resolved"
            value={waste}
            unit=""
            subtext="Waste management complaints successfully resolved, improving campus hygiene"
            color="purple"
          />
          <InsightCard
            id="insight-rate"
            icon={TrendingUp}
            label="Resolution Rate"
            value={resolutionRate}
            unit="%"
            subtext={`${totalResolved} out of ${total} complaints successfully resolved`}
            color="green"
          />
        </div>
      )}

      {/* Progress Bars */}
      {!statsLoading && stats && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Category Breakdown */}
          <div className="glass-card p-6">
            <div className="flex items-center gap-2 mb-5">
              <Award size={18} className="text-green-400" />
              <h3 className="font-semibold text-green-100">Category Breakdown</h3>
            </div>
            <div className="space-y-4">
              {[
                { label: 'Water Waste', value: stats.byCategory.waterWaste, color: 'bg-blue-500' },
                { label: 'Energy Waste', value: stats.byCategory.energyWaste, color: 'bg-yellow-500' },
                { label: 'Waste Management', value: stats.byCategory.wasteManagement, color: 'bg-purple-500' },
                { label: 'Cleanliness Issue', value: stats.byCategory.cleanlinessIssue, color: 'bg-teal-500' },
                { label: 'Infrastructure Damage', value: stats.byCategory.infrastructureDamage, color: 'bg-orange-500' },
              ].map((item) => {
                const pct = total > 0 ? Math.round((item.value / total) * 100) : 0;
                return (
                  <div key={item.label}>
                    <div className="flex justify-between text-xs text-green-400 mb-1">
                      <span>{item.label}</span>
                      <span>{item.value} ({pct}%)</span>
                    </div>
                    <div className="h-2 bg-green-950/60 rounded-full overflow-hidden">
                      <div
                        className={`h-full ${item.color} rounded-full transition-all duration-1000`}
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Status Overview */}
          <div className="glass-card p-6">
            <div className="flex items-center gap-2 mb-5">
              <Leaf size={18} className="text-green-400" />
              <h3 className="font-semibold text-green-100">Impact Overview</h3>
            </div>
            <div className="space-y-4">
              {[
                { label: 'Pending Complaints', value: stats.byStatus.pending, color: 'bg-yellow-500', text: 'text-yellow-300' },
                { label: 'In Progress', value: stats.byStatus.inProgress, color: 'bg-blue-500', text: 'text-blue-300' },
                { label: 'Resolved', value: stats.byStatus.resolved, color: 'bg-green-500', text: 'text-green-300' },
              ].map((item) => {
                const pct = total > 0 ? Math.round((item.value / total) * 100) : 0;
                return (
                  <div key={item.label}>
                    <div className="flex justify-between text-xs text-green-400 mb-1">
                      <span>{item.label}</span>
                      <span className={item.text}>{item.value} ({pct}%)</span>
                    </div>
                    <div className="h-2 bg-green-950/60 rounded-full overflow-hidden">
                      <div
                        className={`h-full ${item.color} rounded-full transition-all duration-1000`}
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>
                );
              })}

              {/* Fun environmental facts */}
              <div className="mt-6 pt-4 border-t border-green-500/10 space-y-2">
                <p className="text-xs text-green-500 font-semibold">Did you know?</p>
                <p className="text-xs text-green-600">💧 {water.toLocaleString()} liters ≈ {Math.round(water / 200)} showers saved</p>
                <p className="text-xs text-green-600">⚡ {energy} kWh ≈ {Math.round(energy / 0.5)} LED bulbs powered for a day</p>
                <p className="text-xs text-green-600">🌱 Every resolved complaint helps SDG 11, 12 & 13</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default SustainabilityInsights;
