import { useState, useEffect, useCallback } from 'react';
import { complaintAPI } from '../services/api';
import { toast } from 'react-toastify';

/**
 * Custom hook for fetching and managing complaints
 * @param {Object} initialFilters - Optional initial filter values
 */
const useComplaints = (initialFilters = {}, options = {}) => {
  const { mineOnly = false } = options;
  const [complaints, setComplaints] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [filters, setFilters] = useState(initialFilters);

  const fetchComplaints = useCallback(async (currentFilters = filters) => {
    setLoading(true);
    setError(null);
    try {
      const apiCall = mineOnly ? complaintAPI.getMyComplaints : complaintAPI.getAll;
      const res = await apiCall(currentFilters);
      setComplaints(res.data.data);
    } catch (err) {
      setError(err.message);
      toast.error(err.message || 'Failed to load complaints');
    } finally {
      setLoading(false);
    }
  }, [filters, mineOnly]);

  useEffect(() => {
    fetchComplaints(filters);
  }, [filters]);

  const applyFilters = (newFilters) => {
    setFilters((prev) => ({ ...prev, ...newFilters }));
  };

  const clearFilters = () => {
    setFilters({});
  };

  return { complaints, loading, error, applyFilters, clearFilters, refetch: fetchComplaints };
};

export default useComplaints;
