const Complaint = require('../models/Complaint');
const { analyzeComplaint } = require('../services/geminiService');

/**
 * @desc    Create a new complaint with AI analysis
 * @route   POST /api/complaints
 * @access  Public
 */
const createComplaint = async (req, res) => {
  try {
    const { title, description, location } = req.body;

    if (!title || !description || !location) {
      return res.status(400).json({ success: false, message: 'Title, description, and location are required.' });
    }

    // Analyze complaint with Gemini AI (or fallback)
    const aiAnalysis = await analyzeComplaint(`${title}. ${description}`);

    // Handle optional image upload
    const imagePath = req.file ? `/uploads/${req.file.filename}` : null;

    const complaint = await Complaint.create({
      createdBy: req.user.id,
      title,
      description,
      location,
      image: imagePath,
      category: aiAnalysis.category,
      priority: aiAnalysis.priority,
      impact: aiAnalysis.impact,
      recommendation: aiAnalysis.recommendation,
      reason: aiAnalysis.reason,
      status: 'Pending',
    });

    res.status(201).json({ success: true, data: complaint });
  } catch (error) {
    console.error('Error creating complaint:', error.message);
    res.status(500).json({ success: false, message: 'Server error while creating complaint.' });
  }
};

/**
 * @desc    Get all complaints with optional filters
 * @route   GET /api/complaints
 * @access  Public
 */
const getComplaints = async (req, res) => {
  try {
    const { status, category, priority, search } = req.query;
    let filter = {};

    if (status) filter.status = status;
    if (category) filter.category = category;
    if (priority) filter.priority = priority;
    if (search) {
      filter.$or = [
        { title: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } },
        { location: { $regex: search, $options: 'i' } },
      ];
    }

    const complaints = await Complaint.find(filter).sort({ createdAt: -1 });

    res.status(200).json({ success: true, count: complaints.length, data: complaints });
  } catch (error) {
    console.error('Error fetching complaints:', error.message);
    res.status(500).json({ success: false, message: 'Server error while fetching complaints.' });
  }
};

/**
 * @desc    Get a single complaint by ID
 * @route   GET /api/complaints/:id
 * @access  Public
 */
const getComplaintById = async (req, res) => {
  try {
    const complaint = await Complaint.findById(req.params.id);

    if (!complaint) {
      return res.status(404).json({ success: false, message: 'Complaint not found.' });
    }

    res.status(200).json({ success: true, data: complaint });
  } catch (error) {
    console.error('Error fetching complaint:', error.message);
    res.status(500).json({ success: false, message: 'Server error while fetching complaint.' });
  }
};

/**
 * @desc    Update a complaint (status, etc.)
 * @route   PUT /api/complaints/:id
 * @access  Admin
 */
const updateComplaint = async (req, res) => {
  try {
    const complaint = await Complaint.findByIdAndUpdate(
      req.params.id,
      { ...req.body },
      { new: true, runValidators: true }
    );

    if (!complaint) {
      return res.status(404).json({ success: false, message: 'Complaint not found.' });
    }

    res.status(200).json({ success: true, data: complaint });
  } catch (error) {
    console.error('Error updating complaint:', error.message);
    res.status(500).json({ success: false, message: 'Server error while updating complaint.' });
  }
};

/**
 * @desc    Delete a complaint
 * @route   DELETE /api/complaints/:id
 * @access  Admin
 */
const deleteComplaint = async (req, res) => {
  try {
    const complaint = await Complaint.findByIdAndDelete(req.params.id);

    if (!complaint) {
      return res.status(404).json({ success: false, message: 'Complaint not found.' });
    }

    res.status(200).json({ success: true, message: 'Complaint deleted successfully.' });
  } catch (error) {
    console.error('Error deleting complaint:', error.message);
    res.status(500).json({ success: false, message: 'Server error while deleting complaint.' });
  }
};

/**
 * @desc    Get sustainability statistics
 * @route   GET /api/complaints/stats
 * @access  Public
 */
const getStats = async (req, res) => {
  try {
    const total = await Complaint.countDocuments();
    const pending = await Complaint.countDocuments({ status: 'Pending' });
    const inProgress = await Complaint.countDocuments({ status: 'In Progress' });
    const resolved = await Complaint.countDocuments({ status: 'Resolved' });

    const waterWaste = await Complaint.countDocuments({ category: 'Water Waste' });
    const energyWaste = await Complaint.countDocuments({ category: 'Energy Waste' });
    const wasteManagement = await Complaint.countDocuments({ category: 'Waste Management' });
    const cleanlinessIssue = await Complaint.countDocuments({ category: 'Cleanliness Issue' });
    const infrastructureDamage = await Complaint.countDocuments({ category: 'Infrastructure Damage' });

    const highPriority = await Complaint.countDocuments({ priority: 'High' });
    const mediumPriority = await Complaint.countDocuments({ priority: 'Medium' });
    const lowPriority = await Complaint.countDocuments({ priority: 'Low' });

    // Sustainability impact calculations
    const resolvedWater = await Complaint.countDocuments({ category: 'Water Waste', status: 'Resolved' });
    const resolvedEnergy = await Complaint.countDocuments({ category: 'Energy Waste', status: 'Resolved' });
    const resolvedWaste = await Complaint.countDocuments({ category: 'Waste Management', status: 'Resolved' });

    // Monthly trends (last 6 months)
    const sixMonthsAgo = new Date();
    sixMonthsAgo.setMonth(sixMonthsAgo.getMonth() - 6);

    const monthlyData = await Complaint.aggregate([
      { $match: { createdAt: { $gte: sixMonthsAgo } } },
      {
        $group: {
          _id: {
            year: { $year: '$createdAt' },
            month: { $month: '$createdAt' },
          },
          count: { $sum: 1 },
        },
      },
      { $sort: { '_id.year': 1, '_id.month': 1 } },
    ]);

    const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    const formattedMonthly = monthlyData.map((item) => ({
      month: monthNames[item._id.month - 1],
      complaints: item.count,
    }));

    res.status(200).json({
      success: true,
      data: {
        total,
        byStatus: { pending, inProgress, resolved },
        byCategory: { waterWaste, energyWaste, wasteManagement, cleanlinessIssue, infrastructureDamage },
        byPriority: { highPriority, mediumPriority, lowPriority },
        sustainability: {
          waterSaved: resolvedWater * 250, // liters
          energySaved: resolvedEnergy * 10, // kWh
          wasteImproved: resolvedWaste,
        },
        monthlyTrend: formattedMonthly,
      },
    });
  } catch (error) {
    console.error('Error fetching stats:', error.message);
    res.status(500).json({ success: false, message: 'Server error while fetching statistics.' });
  }
};

/**
 * @desc    Get logged in user's complaints
 * @route   GET /api/complaints/my
 * @access  Private
 */
const getMyComplaints = async (req, res) => {
  try {
    const { status, category, priority, search } = req.query;
    let filter = { createdBy: req.user.id };

    if (status) filter.status = status;
    if (category) filter.category = category;
    if (priority) filter.priority = priority;
    if (search) {
      filter.$or = [
        { title: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } },
        { location: { $regex: search, $options: 'i' } },
      ];
    }

    const complaints = await Complaint.find(filter).sort({ createdAt: -1 });

    res.status(200).json({ success: true, count: complaints.length, data: complaints });
  } catch (error) {
    console.error('Error fetching my complaints:', error.message);
    res.status(500).json({ success: false, message: 'Server error while fetching your complaints.' });
  }
};

module.exports = {
  createComplaint,
  getComplaints,
  getComplaintById,
  updateComplaint,
  deleteComplaint,
  getStats,
  getMyComplaints,
};
