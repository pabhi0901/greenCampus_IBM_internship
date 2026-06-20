import { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import {
  Send, Upload, X, Loader2, MapPin, FileText, Tag,
  Lightbulb, AlertTriangle, CheckCircle2, Brain, Leaf
} from 'lucide-react';
import { useComplaintContext } from '../context/ComplaintContext';
import PriorityBadge from '../components/PriorityBadge';
import CategoryBadge from '../components/CategoryBadge';

const SubmitComplaint = () => {
  const { submitComplaint } = useComplaintContext();
  const navigate = useNavigate();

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

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    if (file.size > 5 * 1024 * 1024) {
      toast.error('Image must be less than 5MB');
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
    <div className="page-wrapper max-w-4xl mx-auto">
      {/* Page Header */}
      <div className="mb-8">
        <h1 className="section-title text-3xl">Submit a Complaint</h1>
        <p className="section-subtitle">
          Describe the sustainability issue and our AI will analyze it instantly
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Form */}
        <div className="glass-card p-6">
          <div className="flex items-center gap-2 mb-6">
            <div className="w-8 h-8 rounded-lg bg-green-500/20 flex items-center justify-center">
              <FileText size={16} className="text-green-400" />
            </div>
            <h2 className="font-semibold text-green-100">Complaint Details</h2>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4" id="complaint-form">
            {/* Title */}
            <div>
              <label className="text-xs font-semibold text-green-400 uppercase tracking-wide mb-1.5 block">
                Complaint Title *
              </label>
              <input
                id="complaint-title"
                type="text"
                name="title"
                value={formData.title}
                onChange={handleChange}
                placeholder="e.g. Water cooler leaking near Block C"
                className="input-field"
                required
              />
            </div>

            {/* Description */}
            <div>
              <label className="text-xs font-semibold text-green-400 uppercase tracking-wide mb-1.5 block">
                Description *
              </label>
              <textarea
                id="complaint-description"
                name="description"
                value={formData.description}
                onChange={handleChange}
                placeholder="Describe the issue in detail..."
                rows={4}
                className="input-field resize-none"
                required
              />
            </div>

            {/* Location */}
            <div>
              <label className="text-xs font-semibold text-green-400 uppercase tracking-wide mb-1.5 block">
                Location *
              </label>
              <div className="relative">
                <MapPin size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-green-600" />
                <input
                  id="complaint-location"
                  type="text"
                  name="location"
                  value={formData.location}
                  onChange={handleChange}
                  placeholder="e.g. Block C, Ground Floor"
                  className="input-field pl-9"
                  required
                />
              </div>
            </div>

            {/* Image Upload */}
            <div>
              <label className="text-xs font-semibold text-green-400 uppercase tracking-wide mb-1.5 block">
                Photo (Optional)
              </label>
              {imagePreview ? (
                <div className="relative">
                  <img
                    src={imagePreview}
                    alt="Preview"
                    className="w-full h-40 object-cover rounded-xl border border-green-500/20"
                  />
                  <button
                    type="button"
                    onClick={removeImage}
                    id="remove-image-btn"
                    className="absolute top-2 right-2 w-7 h-7 bg-red-900/80 rounded-full flex items-center justify-center text-red-300 hover:bg-red-800/80 transition-colors"
                  >
                    <X size={14} />
                  </button>
                </div>
              ) : (
                <div
                  onClick={() => fileRef.current?.click()}
                  className="border-2 border-dashed border-green-500/20 rounded-xl p-6 text-center cursor-pointer hover:border-green-400/40 hover:bg-green-500/5 transition-all duration-300"
                  id="image-upload-zone"
                >
                  <Upload size={24} className="text-green-600 mx-auto mb-2" />
                  <p className="text-green-500 text-xs">Click to upload image</p>
                  <p className="text-green-700 text-xs mt-1">PNG, JPG, WEBP up to 5MB</p>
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

            {/* Submit */}
            <button
              type="submit"
              id="submit-complaint-btn"
              disabled={loading}
              className="btn-primary w-full flex items-center justify-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {loading ? (
                <>
                  <Loader2 size={18} className="animate-spin" />
                  Analyzing with AI...
                </>
              ) : (
                <>
                  <Send size={18} />
                  Submit Complaint
                </>
              )}
            </button>
          </form>
        </div>

        {/* AI Analysis Result */}
        <div className="space-y-4">
          {loading && (
            <div className="glass-card p-8 text-center animate-fade-in">
              <div className="w-16 h-16 rounded-full bg-green-500/20 flex items-center justify-center mx-auto mb-4 pulse-glow">
                <Brain size={28} className="text-green-400" />
              </div>
              <h3 className="text-green-100 font-semibold mb-2">AI is Analyzing...</h3>
              <p className="text-green-500/70 text-sm">
                Gemini AI is processing your complaint and generating insights
              </p>
              <div className="flex justify-center gap-1 mt-4">
                {[0, 1, 2].map((i) => (
                  <div
                    key={i}
                    className="w-2 h-2 bg-green-400 rounded-full animate-bounce"
                    style={{ animationDelay: `${i * 0.15}s` }}
                  />
                ))}
              </div>
            </div>
          )}

          {result && !loading && (
            <div className="glass-card p-6 border-green-400/30 animate-slide-up">
              <div className="flex items-center gap-2 mb-5">
                <div className="w-8 h-8 rounded-lg bg-green-500/20 flex items-center justify-center">
                  <Brain size={16} className="text-green-400" />
                </div>
                <h2 className="font-semibold text-green-100">AI Analysis Result</h2>
                <CheckCircle2 size={16} className="text-green-400 ml-auto" />
              </div>

              <div className="space-y-4">
                {/* Category & Priority */}
                <div className="flex flex-wrap gap-2">
                  <CategoryBadge category={result.category} />
                  <PriorityBadge priority={result.priority} />
                </div>

                {/* Impact */}
                <div className="bg-blue-500/10 border border-blue-500/20 rounded-xl p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <AlertTriangle size={14} className="text-blue-400" />
                    <p className="text-blue-300 text-xs font-semibold uppercase tracking-wide">Environmental Impact</p>
                  </div>
                  <p className="text-blue-200/80 text-sm leading-relaxed">{result.impact}</p>
                </div>

                {/* Recommendation */}
                <div className="bg-green-500/10 border border-green-500/20 rounded-xl p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <Lightbulb size={14} className="text-green-400" />
                    <p className="text-green-300 text-xs font-semibold uppercase tracking-wide">Recommendation</p>
                  </div>
                  <p className="text-green-200/80 text-sm leading-relaxed">{result.recommendation}</p>
                </div>

                {/* Reason */}
                <div className="bg-purple-500/10 border border-purple-500/20 rounded-xl p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <Tag size={14} className="text-purple-400" />
                    <p className="text-purple-300 text-xs font-semibold uppercase tracking-wide">AI Explanation</p>
                  </div>
                  <p className="text-purple-200/80 text-sm leading-relaxed">{result.reason}</p>
                </div>

                {/* Action buttons */}
                <div className="flex gap-3 pt-2">
                  <button
                    id="view-history-btn"
                    onClick={() => navigate('/history')}
                    className="btn-secondary flex-1 text-sm py-2"
                  >
                    View History
                  </button>
                  <button
                    id="submit-another-btn"
                    onClick={handleReset}
                    className="btn-primary flex-1 text-sm py-2"
                  >
                    Submit Another
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Tip card when no result */}
          {!result && !loading && (
            <div className="glass-card p-6 border-green-500/10">
              <div className="flex items-center gap-2 mb-4">
                <Leaf size={18} className="text-green-400 animate-float" />
                <h3 className="text-green-100 font-semibold">Quick Tips</h3>
              </div>
              <ul className="space-y-2.5 text-xs text-green-400/70">
                {[
                  'Be specific about the location of the issue',
                  'Describe the issue clearly for better AI analysis',
                  'Attach a photo when possible for faster resolution',
                  'Common issues: water leaks, lights left on, overflowing bins',
                ].map((tip, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="text-green-500 font-bold mt-0.5">→</span>
                    {tip}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default SubmitComplaint;
