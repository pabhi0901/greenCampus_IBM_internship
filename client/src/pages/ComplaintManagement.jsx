import { useEffect, useState } from 'react';
import { Search, Trash2, CheckCircle2, Clock, Settings } from 'lucide-react';
import { useComplaintContext } from '../context/ComplaintContext';
import PriorityBadge from '../components/PriorityBadge';
import CategoryBadge from '../components/CategoryBadge';
import { CardSkeleton } from '../components/LoadingSkeleton';

const CATEGORIES = ['All', 'Water Waste', 'Energy Waste', 'Waste Management', 'Cleanliness Issue', 'Infrastructure Damage'];
const PRIORITIES = ['All', 'High', 'Medium', 'Low'];

const ComplaintManagement = () => {
  const { complaints, loading, fetchComplaints, updateComplaintStatus, deleteComplaint } = useComplaintContext();
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [priority, setPriority] = useState('All');
  const [deletingId, setDeletingId] = useState(null);

  useEffect(() => {
    const filters = {};
    if (search) filters.search = search;
    if (category !== 'All') filters.category = category;
    if (priority !== 'All') filters.priority = priority;
    fetchComplaints(filters);
  }, [search, category, priority]);

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this complaint?')) return;
    setDeletingId(id);
    await deleteComplaint(id);
    setDeletingId(null);
  };

  const statusStyles = {
    Pending: 'status-pending',
    'In Progress': 'status-progress',
    Resolved: 'status-resolved',
  };

  return (
    <div className="page-wrapper">
      {/* Header */}
      <div className="flex items-center gap-3 mb-8">
        <div className="w-10 h-10 rounded-xl bg-green-500/20 flex items-center justify-center">
          <Settings size={20} className="text-green-400" />
        </div>
        <div>
          <h1 className="section-title text-3xl">Complaint Management</h1>
          <p className="section-subtitle">Review, update, and resolve campus sustainability complaints</p>
        </div>
      </div>

      {/* Filters */}
      <div className="glass-card p-4 mb-6">
        <div className="flex flex-col md:flex-row gap-3">
          <div className="relative flex-1">
            <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-green-600" />
            <input
              id="manage-search"
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search complaints..."
              className="input-field pl-9 text-sm"
            />
          </div>
          <select
            id="manage-category-filter"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="input-field text-sm md:w-52"
          >
            {CATEGORIES.map((c) => (
              <option key={c} value={c} className="bg-green-950">{c}</option>
            ))}
          </select>
          <select
            id="manage-priority-filter"
            value={priority}
            onChange={(e) => setPriority(e.target.value)}
            className="input-field text-sm md:w-36"
          >
            {PRIORITIES.map((p) => (
              <option key={p} value={p} className="bg-green-950">{p}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Complaint Table / Cards */}
      {loading ? (
        <div className="grid grid-cols-1 gap-4">
          {[...Array(5)].map((_, i) => <CardSkeleton key={i} />)}
        </div>
      ) : complaints.length === 0 ? (
        <div className="glass-card p-16 text-center">
          <Settings size={40} className="text-green-700 mx-auto mb-4" />
          <h3 className="text-green-300 font-semibold mb-2">No complaints found</h3>
          <p className="text-green-600 text-sm">Try adjusting your search or filters</p>
        </div>
      ) : (
        <div className="space-y-3">
          {complaints.map((complaint) => (
            <div
              key={complaint._id}
              id={`manage-card-${complaint._id}`}
              className="glass-card-hover p-4 md:p-5"
            >
              <div className="flex flex-col md:flex-row md:items-start gap-4">
                {/* Content */}
                <div className="flex-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-2 mb-1">
                    <h3 className="text-green-100 font-semibold text-sm">{complaint.title}</h3>
                    <span className={`px-2 py-0.5 rounded-full text-xs font-semibold ${statusStyles[complaint.status] || 'status-pending'}`}>
                      {complaint.status}
                    </span>
                  </div>
                  <p className="text-green-400/60 text-xs mb-3 line-clamp-2">{complaint.description}</p>
                  <div className="flex flex-wrap items-center gap-3 text-xs text-green-600">
                    <span>📍 {complaint.location}</span>
                    <span>🗓 {new Date(complaint.createdAt).toLocaleDateString('en-IN')}</span>
                  </div>
                  <div className="flex flex-wrap gap-2 mt-2">
                    <CategoryBadge category={complaint.category} />
                    <PriorityBadge priority={complaint.priority} />
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex flex-wrap gap-2 shrink-0">
                  {complaint.status !== 'In Progress' && complaint.status !== 'Resolved' && (
                    <button
                      id={`btn-inprogress-${complaint._id}`}
                      onClick={() => updateComplaintStatus(complaint._id, 'In Progress')}
                      className="btn-warning flex items-center gap-1.5 text-xs py-1.5 px-3"
                    >
                      <Clock size={13} /> In Progress
                    </button>
                  )}
                  {complaint.status !== 'Resolved' && (
                    <button
                      id={`btn-resolve-${complaint._id}`}
                      onClick={() => updateComplaintStatus(complaint._id, 'Resolved')}
                      className="btn-success flex items-center gap-1.5 text-xs py-1.5 px-3"
                    >
                      <CheckCircle2 size={13} /> Resolve
                    </button>
                  )}
                  <button
                    id={`btn-delete-${complaint._id}`}
                    onClick={() => handleDelete(complaint._id)}
                    disabled={deletingId === complaint._id}
                    className="btn-danger flex items-center gap-1.5 text-xs py-1.5 px-3 disabled:opacity-50"
                  >
                    <Trash2 size={13} />
                    {deletingId === complaint._id ? 'Deleting...' : 'Delete'}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ComplaintManagement;
