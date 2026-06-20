import { useEffect } from 'react';
import {
  FileText, Droplets, Zap, Trash2, AlertTriangle,
  TrendingUp, LayoutDashboard
} from 'lucide-react';
import {
  PieChart, Pie, Cell, LineChart, Line, XAxis, YAxis,
  CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, Legend
} from 'recharts';
import { useComplaintContext } from '../context/ComplaintContext';
import StatCard from '../components/StatCard';
import { StatSkeleton, ChartSkeleton } from '../components/LoadingSkeleton';

const COLORS = ['#3b82f6', '#eab308', '#a855f7', '#14b8a6', '#f97316'];

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="glass-card p-3 text-xs">
        <p className="text-green-300 font-semibold mb-1">{label}</p>
        {payload.map((entry, i) => (
          <p key={i} style={{ color: entry.color }}>{entry.name}: {entry.value}</p>
        ))}
      </div>
    );
  }
  return null;
};

const Dashboard = () => {
  const { stats, statsLoading, fetchStats } = useComplaintContext();

  useEffect(() => {
    fetchStats();
  }, [fetchStats]);

  const categoryData = stats
    ? [
        { name: 'Water Waste', value: stats.byCategory.waterWaste },
        { name: 'Energy Waste', value: stats.byCategory.energyWaste },
        { name: 'Waste Mgmt', value: stats.byCategory.wasteManagement },
        { name: 'Cleanliness', value: stats.byCategory.cleanlinessIssue },
        { name: 'Infrastructure', value: stats.byCategory.infrastructureDamage },
      ]
    : [];

  const priorityData = stats
    ? [
        { name: 'High', value: stats.byPriority.highPriority, fill: '#ef4444' },
        { name: 'Medium', value: stats.byPriority.mediumPriority, fill: '#f97316' },
        { name: 'Low', value: stats.byPriority.lowPriority, fill: '#22c55e' },
      ]
    : [];

  return (
    <div className="page-wrapper">
      {/* Header */}
      <div className="flex items-center gap-3 mb-8">
        <div className="w-10 h-10 rounded-xl bg-green-500/20 flex items-center justify-center">
          <LayoutDashboard size={20} className="text-green-400" />
        </div>
        <div>
          <h1 className="section-title text-3xl">Admin Dashboard</h1>
          <p className="section-subtitle">Real-time sustainability metrics and insights</p>
        </div>
      </div>

      {/* Stat Cards */}
      {statsLoading ? (
        <div className="grid grid-cols-2 lg:grid-cols-5 gap-4 mb-8">
          {[...Array(5)].map((_, i) => <StatSkeleton key={i} />)}
        </div>
      ) : (
        <div className="grid grid-cols-2 lg:grid-cols-5 gap-4 mb-8">
          <StatCard id="stat-total" icon={FileText} label="Total Complaints" value={stats?.total ?? 0} color="green" />
          <StatCard id="stat-water" icon={Droplets} label="Water Waste" value={stats?.byCategory.waterWaste ?? 0} color="blue" />
          <StatCard id="stat-energy" icon={Zap} label="Energy Waste" value={stats?.byCategory.energyWaste ?? 0} color="yellow" />
          <StatCard id="stat-waste" icon={Trash2} label="Waste Management" value={stats?.byCategory.wasteManagement ?? 0} color="purple" />
          <StatCard id="stat-high" icon={AlertTriangle} label="High Priority" value={stats?.byPriority.highPriority ?? 0} color="red" />
        </div>
      )}

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        {/* Pie Chart */}
        {statsLoading ? <ChartSkeleton /> : (
          <div className="glass-card p-6" id="chart-categories">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-green-500/20 flex items-center justify-center">
                <FileText size={14} className="text-green-400" />
              </div>
              <h3 className="font-semibold text-green-100 text-sm">Complaint Categories</h3>
            </div>
            <ResponsiveContainer width="100%" height={240}>
              <PieChart>
                <Pie
                  data={categoryData}
                  cx="50%"
                  cy="50%"
                  outerRadius={90}
                  innerRadius={50}
                  dataKey="value"
                  label={({ name, value }) => value > 0 ? `${name}: ${value}` : ''}
                  labelLine={false}
                >
                  {categoryData.map((_, index) => (
                    <Cell key={index} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip content={<CustomTooltip />} />
              </PieChart>
            </ResponsiveContainer>
            {/* Legend */}
            <div className="flex flex-wrap gap-3 mt-3">
              {categoryData.map((item, i) => (
                <span key={i} className="flex items-center gap-1.5 text-xs text-green-400/70">
                  <span className="w-2.5 h-2.5 rounded-full" style={{ background: COLORS[i] }} />
                  {item.name}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Priority Bar Chart */}
        {statsLoading ? <ChartSkeleton /> : (
          <div className="glass-card p-6" id="chart-priority">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-red-500/20 flex items-center justify-center">
                <AlertTriangle size={14} className="text-red-400" />
              </div>
              <h3 className="font-semibold text-green-100 text-sm">Priority Distribution</h3>
            </div>
            <ResponsiveContainer width="100%" height={240}>
              <BarChart data={priorityData} barSize={48}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(34,197,94,0.1)" />
                <XAxis dataKey="name" tick={{ fill: '#86efac', fontSize: 12 }} axisLine={false} />
                <YAxis tick={{ fill: '#86efac', fontSize: 12 }} axisLine={false} />
                <Tooltip content={<CustomTooltip />} />
                <Bar dataKey="value" radius={[6, 6, 0, 0]} name="Complaints">
                  {priorityData.map((entry, i) => (
                    <Cell key={i} fill={entry.fill} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        )}
      </div>

      {/* Monthly Trend Line Chart */}
      {statsLoading ? <ChartSkeleton /> : (
        <div className="glass-card p-6" id="chart-monthly">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-8 h-8 rounded-lg bg-teal-500/20 flex items-center justify-center">
              <TrendingUp size={14} className="text-teal-400" />
            </div>
            <h3 className="font-semibold text-green-100 text-sm">Monthly Complaint Trend</h3>
          </div>
          <ResponsiveContainer width="100%" height={220}>
            <LineChart data={stats?.monthlyTrend || []}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(34,197,94,0.1)" />
              <XAxis dataKey="month" tick={{ fill: '#86efac', fontSize: 12 }} axisLine={false} />
              <YAxis tick={{ fill: '#86efac', fontSize: 12 }} axisLine={false} />
              <Tooltip content={<CustomTooltip />} />
              <Line
                type="monotone"
                dataKey="complaints"
                stroke="#22c55e"
                strokeWidth={2.5}
                dot={{ fill: '#22c55e', r: 5, strokeWidth: 0 }}
                activeDot={{ r: 7, fill: '#4ade80' }}
                name="Complaints"
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      )}

      {/* Status Summary */}
      {!statsLoading && stats && (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-6">
          {[
            { label: 'Pending', value: stats.byStatus.pending, color: 'yellow' },
            { label: 'In Progress', value: stats.byStatus.inProgress, color: 'blue' },
            { label: 'Resolved', value: stats.byStatus.resolved, color: 'green' },
          ].map((item) => (
            <div key={item.label} className="glass-card p-4 text-center">
              <p className={`text-3xl font-bold mb-1 ${
                item.color === 'yellow' ? 'text-yellow-300' :
                item.color === 'blue' ? 'text-blue-300' : 'text-green-300'
              }`}>{item.value}</p>
              <p className="text-xs text-green-500">{item.label}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Dashboard;
