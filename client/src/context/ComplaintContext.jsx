import { createContext, useContext, useState, useCallback } from 'react';
import { complaintAPI } from '../services/api';
import { toast } from 'react-toastify';

// Create context
const ComplaintContext = createContext(null);

/**
 * Global Complaint Context Provider
 * Manages complaint state and actions across the app
 */
export const ComplaintProvider = ({ children }) => {
  const [complaints, setComplaints] = useState([]);
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(false);
  const [statsLoading, setStatsLoading] = useState(false);

  // Fetch all complaints with optional filters
  const fetchComplaints = useCallback(async (filters = {}) => {
    setLoading(true);
    try {
      const res = await complaintAPI.getAll(filters);
      setComplaints(res.data.data);
    } catch (error) {
      toast.error(error.message || 'Failed to fetch complaints');
    } finally {
      setLoading(false);
    }
  }, []);

  // Fetch dashboard statistics
  const fetchStats = useCallback(async () => {
    setStatsLoading(true);
    try {
      const res = await complaintAPI.getStats();
      setStats(res.data.data);
    } catch (error) {
      toast.error(error.message || 'Failed to fetch statistics');
    } finally {
      setStatsLoading(false);
    }
  }, []);

  // Submit a new complaint
  const submitComplaint = async (formData) => {
    try {
      const res = await complaintAPI.create(formData);
      setComplaints((prev) => [res.data.data, ...prev]);
      return res.data.data;
    } catch (error) {
      throw new Error(error.message || 'Failed to submit complaint');
    }
  };

  // Update complaint status
  const updateComplaintStatus = async (id, status) => {
    try {
      const res = await complaintAPI.update(id, { status });
      setComplaints((prev) =>
        prev.map((c) => (c._id === id ? res.data.data : c))
      );
      toast.success(`Complaint marked as ${status}`);
    } catch (error) {
      toast.error(error.message || 'Failed to update complaint');
    }
  };

  // Delete a complaint
  const deleteComplaint = async (id) => {
    try {
      await complaintAPI.delete(id);
      setComplaints((prev) => prev.filter((c) => c._id !== id));
      toast.success('Complaint deleted successfully');
    } catch (error) {
      toast.error(error.message || 'Failed to delete complaint');
    }
  };

  return (
    <ComplaintContext.Provider
      value={{
        complaints,
        stats,
        loading,
        statsLoading,
        fetchComplaints,
        fetchStats,
        submitComplaint,
        updateComplaintStatus,
        deleteComplaint,
      }}
    >
      {children}
    </ComplaintContext.Provider>
  );
};

// Custom hook to use ComplaintContext
export const useComplaintContext = () => {
  const context = useContext(ComplaintContext);
  if (!context) {
    throw new Error('useComplaintContext must be used within a ComplaintProvider');
  }
  return context;
};

export default ComplaintContext;
