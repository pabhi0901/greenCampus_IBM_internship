import { useEffect, useState } from 'react';
import { Search, Filter, ClipboardList } from 'lucide-react';
import useComplaints from '../hooks/useComplaints';
import ComplaintCard from '../components/ComplaintCard';
import { CardSkeleton } from '../components/LoadingSkeleton';

const CATEGORIES = ['All', 'Water Waste', 'Energy Waste', 'Waste Management', 'Cleanliness Issue', 'Infrastructure Damage'];
const STATUSES = ['All', 'Pending', 'In Progress', 'Resolved'];

const ComplaintHistory = () => {
  const { complaints, loading, applyFilters, clearFilters } = useComplaints({}, { mineOnly: true });
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [status, setStatus] = useState('All');

  useEffect(() => {
    const filters = {};
    if (search) filters.search = search;
    if (category !== 'All') filters.category = category;
    if (status !== 'All') filters.status = status;
    applyFilters(filters);
  }, [search, category, status]);

  const totalCount = complaints.length;
  const pendingCount = complaints.filter((c) => c.status === 'Pending').length;
  const resolvedCount = complaints.filter((c) => c.status === 'Resolved').length;

  return (
    <div className="page-wrapper">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="section-title text-3xl">My Complaints</h1>
          <p className="section-subtitle">Track all your submitted sustainability reports</p>
        </div>

        {/* Quick stats */}
        <div className="flex gap-4 text-center">
          <div className="glass-card px-4 py-2">
            <p className="text-xl font-bold text-green-300">{totalCount}</p>
            <p className="text-xs text-green-600">Total</p>
          </div>
          <div className="glass-card px-4 py-2">
            <p className="text-xl font-bold text-yellow-300">{pendingCount}</p>
            <p className="text-xs text-green-600">Pending</p>
          </div>
          <div className="glass-card px-4 py-2">
            <p className="text-xl font-bold text-emerald-300">{resolvedCount}</p>
            <p className="text-xs text-green-600">Resolved</p>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="glass-card p-4 mb-6">
        <div className="flex flex-col md:flex-row gap-3">
          {/* Search */}
          <div className="relative flex-1">
            <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-green-600" />
            <input
              id="complaint-search"
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search complaints..."
              className="input-field pl-9 text-sm"
            />
          </div>

          {/* Status filter */}
          <select
            id="status-filter"
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            className="input-field text-sm md:w-44"
          >
            {STATUSES.map((s) => (
              <option key={s} value={s} className="bg-green-950">{s}</option>
            ))}
          </select>

          {/* Category filter */}
          <select
            id="category-filter"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="input-field text-sm md:w-52"
          >
            {CATEGORIES.map((c) => (
              <option key={c} value={c} className="bg-green-950">{c}</option>
            ))}
          </select>

          {/* Clear filters */}
          {(search || category !== 'All' || status !== 'All') && (
            <button
              id="clear-filters-btn"
              onClick={() => {
                setSearch('');
                setCategory('All');
                setStatus('All');
                clearFilters();
              }}
              className="btn-secondary text-sm whitespace-nowrap"
            >
              Clear Filters
            </button>
          )}
        </div>
      </div>

      {/* Complaint Grid */}
      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {[...Array(6)].map((_, i) => <CardSkeleton key={i} />)}
        </div>
      ) : complaints.length === 0 ? (
        <div className="glass-card p-16 text-center">
          <div className="w-16 h-16 rounded-full bg-green-500/10 flex items-center justify-center mx-auto mb-4">
            <ClipboardList size={28} className="text-green-600" />
          </div>
          <h3 className="text-green-300 font-semibold mb-2">No complaints found</h3>
          <p className="text-green-600 text-sm">
            {search || category !== 'All' || status !== 'All'
              ? 'Try adjusting your filters'
              : 'Submit your first complaint to get started'}
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {complaints.map((complaint) => (
            <ComplaintCard
              key={complaint._id}
              complaint={complaint}
              id={`complaint-card-${complaint._id}`}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default ComplaintHistory;
