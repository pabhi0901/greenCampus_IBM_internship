import { useState, useRef, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { toast } from 'react-toastify';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Send, Upload, X, Loader2, MapPin, FileText, Tag,
  Lightbulb, AlertTriangle, CheckCircle2, Brain, Leaf, Info
} from 'lucide-react';
import { useComplaintContext } from '../context/ComplaintContext';
import PriorityBadge from '../components/PriorityBadge';
import CategoryBadge from '../components/CategoryBadge';

const SubmitComplaint = () => {
  const { submitComplaint } = useComplaintContext();
  const navigate = useNavigate();
  const locationSearch = useLocation().search;

  const [formData, setFormData] = useState({
    title: '',
    description: '',
    location: '',
  });
  const [image, setImage] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const fileRef = useRef(null);

  // Auto-populate based on category URL parameter from interactive nerve home
  useEffect(() => {
    const categoryParam = new URLSearchParams(locationSearch).get('category');
    if (categoryParam) {
      const formattedTitle = categoryParam.charAt(0).toUpperCase() + categoryParam.slice(1);
      setFormData({
        title: `${formattedTitle} anomaly: `,
        description: '',
        location: '',
      });
      toast.success(`System pre-filled for ${formattedTitle} category!`);
    }
  }, [locationSearch]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    if (file.size > 5 * 1024 * 1024) {
      toast.error('Image size must be less than 5MB');
      return;
    }
    setImage(file);
    setImagePreview(URL.createObjectURL(file));
  };

  const removeImage = () => {
    setImage(null);
    setImagePreview(null);
    if (fileRef.current) fileRef.current.value = '';
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.title || !formData.description || !formData.location) {
      toast.error('Please fill in all required fields');
      return;
    }

    setLoading(true);
    setResult(null);

    try {
      const data = new FormData();
      data.append('title', formData.title);
      data.append('description', formData.description);
      data.append('location', formData.location);
      if (image) data.append('image', image);

      const complaint = await submitComplaint(data);
      setResult(complaint);
      toast.success('🌿 Complaint submitted and analyzed successfully!');
    } catch (err) {
      toast.error(err.message || 'Failed to submit complaint');
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setFormData({ title: '', description: '', location: '' });
    setImage(null);
    setImagePreview(null);
    setResult(null);
    if (fileRef.current) fileRef.current.value = '';
  };

  return (
    <div className="p-6 max-w-5xl mx-auto space-y-8">
      {/* Page Header */}
      <div className="space-y-2">
        <h1 className="text-4xl font-black font-heading text-white tracking-tight">
          Report <span className="text-green-400">Issue</span>
        </h1>
        <p className="text-green-100/60 max-w-2xl text-sm leading-relaxed">
          Describe the campus sustainability anomaly. Gemini AI will analyze, categorize, and prioritize it in real-time.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Form Container */}
        <div className="lg:col-span-6">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            className="p-8 bg-gradient-to-b from-green-500/[0.08] to-green-600/[0.02] border border-green-500/15 shadow-2xl rounded-[2.5rem] relative overflow-hidden"
          >
            {/* Ambient background decoration */}
            <div className="absolute top-0 right-0 w-24 h-24 rounded-full pointer-events-none"
              style={{ background: 'radial-gradient(circle, rgba(34,197,94,0.06) 0%, transparent 70%)' }} />

            <div className="flex items-center gap-3 mb-8">
              <div className="w-10 h-10 rounded-2xl bg-green-500/10 border border-green-500/20 flex items-center justify-center text-green-400">
                <FileText size={20} />
              </div>
              <div>
                <h3 className="font-heading font-700 text-white text-base">Issue Details</h3>
                <p className="text-[10px] text-green-500/60 font-semibold uppercase tracking-wider">MERN Submission Core</p>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6" id="complaint-form">
              {/* Title */}
              <div className="space-y-2">
                <label className="text-xs font-bold text-green-400/80 uppercase tracking-wider">
                  Complaint Title *
                </label>
                <input
                  id="complaint-title"
                  type="text"
                  name="title"
                  value={formData.title}
                  onChange={handleChange}
                  placeholder="e.g. Water cooler leaking near Block C"
                  className="w-full bg-[#07110B]/60 border border-green-500/20 rounded-2xl px-4 py-3.5 text-white placeholder-green-100/20 focus:outline-none focus:border-green-400 focus:ring-2 focus:ring-green-400/10 transition-all text-sm"
                  required
                />
              </div>

              {/* Description */}
              <div className="space-y-2">
                <label className="text-xs font-bold text-green-400/80 uppercase tracking-wider">
                  Description *
                </label>
                <textarea
                  id="complaint-description"
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  placeholder="Describe the issue in detail, such as severity, duration, or exact nature of wastage..."
                  rows={4}
                  className="w-full bg-[#07110B]/60 border border-green-500/20 rounded-2xl px-4 py-3.5 text-white placeholder-green-100/20 focus:outline-none focus:border-green-400 focus:ring-2 focus:ring-green-400/10 transition-all text-sm resize-none"
                  required
                />
              </div>

              {/* Location */}
              <div className="space-y-2">
                <label className="text-xs font-bold text-green-400/80 uppercase tracking-wider">
                  Location *
                </label>
                <div className="relative">
                  <MapPin size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-green-500" />
                  <input
                    id="complaint-location"
                    type="text"
                    name="location"
                    value={formData.location}
                    onChange={handleChange}
                    placeholder="e.g. Block C, Ground Floor Hallway"
                    className="w-full bg-[#07110B]/60 border border-green-500/20 rounded-2xl pl-11 pr-4 py-3.5 text-white placeholder-green-100/20 focus:outline-none focus:border-green-400 focus:ring-2 focus:ring-green-400/10 transition-all text-sm"
                    required
                  />
                </div>
              </div>

              {/* Image Upload */}
              <div className="space-y-2">
                <label className="text-xs font-bold text-green-400/80 uppercase tracking-wider">
                  Photo Evidence (Optional)
                </label>
                {imagePreview ? (
                  <div className="relative rounded-2xl overflow-hidden border border-green-500/30">
                    <img
                      src={imagePreview}
                      alt="Evidence Preview"
                      className="w-full h-44 object-cover"
                    />
                    <button
                      type="button"
                      onClick={removeImage}
                      id="remove-image-btn"
                      className="absolute top-3 right-3 w-8 h-8 bg-red-950/80 hover:bg-red-900 border border-red-500/30 rounded-xl flex items-center justify-center text-red-300 transition-colors shadow-lg"
                    >
                      <X size={15} />
                    </button>
                  </div>
                ) : (
                  <div
                    onClick={() => fileRef.current?.click()}
                    className="border-2 border-dashed border-green-500/20 rounded-2xl p-8 text-center cursor-pointer hover:border-green-400/40 hover:bg-green-500/5 transition-all duration-300"
                    id="image-upload-zone"
                  >
                    <Upload size={24} className="text-green-500/80 mx-auto mb-2" />
                    <p className="text-green-100/80 text-xs font-bold">Select File</p>
                    <p className="text-green-500/50 text-[10px] mt-1">Supports JPEG, PNG, WEBP up to 5MB</p>
                  </div>
                )}
                <input
                  ref={fileRef}
                  type="file"
                  accept="image/*"
                  onChange={handleImageChange}
                  className="hidden"
                  id="image-file-input"
                />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                id="submit-complaint-btn"
                disabled={loading}
                className="w-full bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-400 hover:to-emerald-400 text-[#07110B] font-bold py-3.5 px-6 rounded-2xl transition-all duration-300 shadow-[0_0_25px_rgba(34,197,94,0.15)] flex items-center justify-center gap-2 hover:scale-[1.01] disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {loading ? (
                  <>
                    <Loader2 size={18} className="animate-spin" />
                    <span>Analyzing Anomaly...</span>
                  </>
                ) : (
                  <>
                    <Send size={16} />
                    <span>Transmit Report</span>
                  </>
                )}
              </button>
            </form>
          </motion.div>
        </div>

        {/* AI & Quick Tips Sidebar */}
        <div className="lg:col-span-6 space-y-6">
          <AnimatePresence mode="wait">
            {/* Loading Scanner */}
            {loading && (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                className="p-8 bg-gradient-to-b from-green-500/[0.08] to-green-600/[0.02] border border-green-500/15 shadow-2xl rounded-[2.5rem] text-center space-y-6 relative overflow-hidden"
              >
                {/* Holographic scanner effect */}
                <div className="absolute top-0 left-0 w-full h-[3px] bg-gradient-to-r from-transparent via-green-400 to-transparent animate-pulse" style={{ animationDuration: '1s' }} />

                <div className="w-16 h-16 rounded-3xl bg-green-500/15 border border-green-500/25 flex items-center justify-center mx-auto pulse-glow text-green-400">
                  <Brain size={32} />
                </div>
                <div className="space-y-2">
                  <h3 className="font-heading font-800 text-white text-lg">Holographic AI Scanner</h3>
                  <p className="text-green-500/70 text-xs max-w-sm mx-auto leading-relaxed">
                    Gemini AI is parsing the context, detecting anomalies, calculating priority weights, and generating carbon-impact estimates...
                  </p>
                </div>

                <div className="flex justify-center gap-1.5 pt-4">
                  {[0, 1, 2, 3].map((i) => (
                    <div
                      key={i}
                      className="w-2.5 h-2.5 bg-green-400 rounded-full animate-bounce"
                      style={{ animationDelay: `${i * 0.15}s` }}
                    />
                  ))}
                </div>
              </motion.div>
            )}

            {/* Results Display */}
            {result && !loading && (
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                className="p-8 bg-gradient-to-b from-green-500/[0.08] to-green-600/[0.02] border border-green-400/20 shadow-2xl rounded-[2.5rem] space-y-6"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-2xl bg-green-500/10 border border-green-500/20 flex items-center justify-center text-green-400">
                    <Brain size={20} />
                  </div>
                  <div>
                    <h3 className="font-heading font-700 text-white text-base font-bold">Analysis Audit</h3>
                    <p className="text-[10px] text-green-500/60 font-semibold uppercase tracking-wider">Gemini System Resolved</p>
                  </div>
                  <CheckCircle2 size={20} className="text-green-400 ml-auto" />
                </div>

                <div className="space-y-4">
                  {/* Category & Priority Row */}
                  <div className="flex items-center gap-3 p-1">
                    <CategoryBadge category={result.category} />
                    <PriorityBadge priority={result.priority} />
                  </div>

                  {/* Impact block - Colored Blue/Water */}
                  <div className="bg-blue-500/[0.06] border border-blue-500/15 rounded-2xl p-5 space-y-1.5">
                    <div className="flex items-center gap-2 text-blue-400 font-semibold uppercase text-[10px] tracking-wider">
                      <AlertTriangle size={14} />
                      <span>Environmental Impact</span>
                    </div>
                    <p className="text-blue-100/80 text-xs leading-relaxed">{result.impact}</p>
                  </div>

                  {/* Recommendation block - Colored Green */}
                  <div className="bg-emerald-500/[0.06] border border-emerald-500/15 rounded-2xl p-5 space-y-1.5">
                    <div className="flex items-center gap-2 text-emerald-400 font-semibold uppercase text-[10px] tracking-wider">
                      <Lightbulb size={14} />
                      <span>Recommendation</span>
                    </div>
                    <p className="text-emerald-100/80 text-xs leading-relaxed">{result.recommendation}</p>
                  </div>

                  {/* Explanation block - Colored Purple */}
                  <div className="bg-purple-500/[0.06] border border-purple-500/15 rounded-2xl p-5 space-y-1.5">
                    <div className="flex items-center gap-2 text-purple-400 font-semibold uppercase text-[10px] tracking-wider">
                      <Tag size={14} />
                      <span>AI Audit Logic</span>
                    </div>
                    <p className="text-purple-100/80 text-xs leading-relaxed">{result.reason}</p>
                  </div>

                  {/* Buttons */}
                  <div className="flex gap-4 pt-4 border-t border-green-500/10">
                    <button
                      id="view-history-btn"
                      onClick={() => navigate('/history')}
                      className="flex-1 py-3 bg-green-500/10 border border-green-500/20 text-green-300 font-bold rounded-2xl hover:bg-green-500/20 transition-all hover:scale-[1.02] text-xs"
                    >
                      View Reports
                    </button>
                    <button
                      id="submit-another-btn"
                      onClick={handleReset}
                      className="flex-1 py-3 bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-400 hover:to-emerald-400 text-[#07110B] font-bold rounded-2xl transition-all duration-300 hover:scale-[1.02] text-xs"
                    >
                      File Another
                    </button>
                  </div>
                </div>
              </motion.div>
            )}

            {/* Quick Tips */}
            {!result && !loading && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="p-8 bg-gradient-to-b from-green-500/[0.08] to-green-600/[0.02] border border-green-500/15 shadow-xl rounded-[2.5rem] space-y-6"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-2xl bg-green-500/10 border border-green-500/20 flex items-center justify-center text-green-400">
                    <Info size={18} />
                  </div>
                  <div>
                    <h3 className="font-heading font-700 text-white text-base">Quick Guidelines</h3>
                    <p className="text-[10px] text-green-500/60 font-semibold uppercase tracking-wider">Platform Instructions</p>
                  </div>
                </div>

                <div className="space-y-4">
                  {[
                    { title: 'Anatomy Precision', text: 'State the exact location (e.g. Block C, 3rd Floor, Room 304) to help maintenance engineers locate the issue quickly.' },
                    { title: 'Detail the waste', text: 'Describe the wastage (e.g. leaking water pipe, HVAC active in unoccupied halls) to help the AI calculate impact weights.' },
                    { title: 'Upload evidence', text: 'Photos allow the Gemini system to audit visual details and speed up repair classifications.' },
                  ].map((tip, i) => (
                    <div key={i} className="flex gap-3">
                      <div className="text-green-400 font-bold shrink-0 text-sm mt-0.5">0{i+1}.</div>
                      <div className="space-y-1">
                        <h4 className="text-xs text-green-300 font-bold uppercase tracking-wider">{tip.title}</h4>
                        <p className="text-[11px] text-green-400/60 leading-relaxed">{tip.text}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};

export default SubmitComplaint;
