const express = require('express');
const router = express.Router();
const upload = require('../middleware/uploadMiddleware');
const {
  createComplaint,
  getComplaints,
  getComplaintById,
  updateComplaint,
  deleteComplaint,
  getStats,
  getMyComplaints,
} = require('../controllers/complaintController');
const { protect, authorize } = require('../middleware/authMiddleware');

// User complaints route (placed before :id to prevent conflict)
router.get('/my', protect, getMyComplaints);

// Stats route (placed before :id to prevent conflict)
router.get('/stats', protect, getStats);

// General endpoints
router.route('/')
  .get(protect, authorize('admin'), getComplaints)
  .post(protect, upload.single('image'), createComplaint);

router.route('/:id')
  .get(protect, getComplaintById)
  .put(protect, authorize('admin'), updateComplaint)
  .delete(protect, authorize('admin'), deleteComplaint);

module.exports = router;
