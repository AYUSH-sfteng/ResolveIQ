import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { createComplaint } from '../services/api';
import { ArrowLeft, Send, Sparkles, CheckCircle, Copy, Check, Search, ShieldCheck, Building, ShieldAlert } from 'lucide-react';
import ThemeToggle from '../components/ThemeToggle';

export default function StudentReport() {
  const navigate = useNavigate();
  const [studentName, setStudentName] = useState('');
  const [description, setDescription] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submittedData, setSubmittedData] = useState(null);
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!studentName.trim() || !description.trim()) return;

    setSubmitting(true);
    setError(null);

    try {
      const result = await createComplaint(studentName, description);
      setSubmittedData(result);
    } catch (err) {
      console.error('Submission failed:', err);
      setError('Failed to submit grievance. Please verify backend connection.');
    } finally {
      setSubmitting(false);
    }
  };

  const copyTrackingId = () => {
    if (!submittedData?.trackingId) return;
    navigator.clipboard.writeText(submittedData.trackingId);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="min-h-screen bg-[#FAF9F6] dark:bg-[#14201A] text-[#1F2937] dark:text-[#F3F4F6] flex flex-col font-sans selection:bg-[#D97706] selection:text-white relative transition-colors duration-200">
      
      {/* Background radial dot grid */}
      <div className="absolute inset-0 bg-[radial-gradient(#D1D5DB_1px,transparent_1px)] dark:bg-[radial-gradient(#2D3B33_1px,transparent_1px)] [background-size:20px_20px] pointer-events-none"></div>

      {/* Navigation Header */}
      <header className="relative z-10 py-5 px-4 sm:px-8 bg-white dark:bg-[#1C2B22] border-b border-[#E5E7EB] dark:border-[#2D3B33] shadow-sm">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <Link 
            to="/" 
            aria-label="Navigate back to Home"
            className="inline-flex items-center gap-2 text-xs font-bold text-[#6B7280] dark:text-[#9CA3AF] hover:text-[#1B4332] dark:hover:text-[#74C69D] focus:outline-none focus:ring-2 focus:ring-[#D97706]/40 rounded-lg p-1 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Home</span>
          </Link>

          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-[#1B4332] dark:text-[#74C69D]" />
              <span className="text-base font-black text-[#1F2937] dark:text-white">Resolve<span className="text-[#D97706] dark:text-[#F59E0B]">IQ</span></span>
            </div>
            <ThemeToggle />
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="relative z-10 max-w-2xl w-full mx-auto px-4 py-10 flex-1">
        
        {!submittedData ? (
          /* Submission Form */
          <div className="bg-white dark:bg-[#1C2B22] rounded-3xl border border-[#E5E7EB] dark:border-[#2D3B33] shadow-xl p-6 sm:p-10">
            <div className="text-center mb-8">
              <div className="w-12 h-12 rounded-2xl bg-[#1B4332]/10 dark:bg-[#2D6A4F]/30 text-[#1B4332] dark:text-[#74C69D] flex items-center justify-center mx-auto mb-3 border border-[#1B4332]/20 dark:border-[#2D6A4F]/50 shadow-inner">
                <Sparkles className="w-6 h-6 text-[#D97706] dark:text-[#F59E0B]" />
              </div>
              <h1 className="text-2xl sm:text-3xl font-black text-[#1F2937] dark:text-white tracking-tight">Report a Campus Issue</h1>
              <p className="text-sm text-[#6B7280] dark:text-[#9CA3AF] font-medium mt-1">
                Describe your grievance in plain language. Our AI will automatically classify and route it to the right team.
              </p>
            </div>

            {error && (
              <div className="mb-6 p-4 bg-red-50 dark:bg-red-950/50 border border-red-200 dark:border-red-800 rounded-2xl text-xs font-bold text-red-700 dark:text-red-300">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-xs font-extrabold text-[#1F2937] dark:text-[#F3F4F6] uppercase tracking-wider mb-2">
                  Your Full Name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={studentName}
                  onChange={(e) => setStudentName(e.target.value)}
                  placeholder="e.g. Alex Rivera"
                  disabled={submitting}
                  className="w-full px-4 py-3 bg-[#FAF9F6] dark:bg-[#14201A] border border-[#E5E7EB] dark:border-[#2D3B33] rounded-2xl text-sm font-medium text-[#1F2937] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#D97706]/40 transition-all disabled:opacity-50"
                />
              </div>

              <div>
                <label className="block text-xs font-extrabold text-[#1F2937] dark:text-[#F3F4F6] uppercase tracking-wider mb-2">
                  Complaint Description <span className="text-red-500">*</span>
                </label>
                <textarea
                  required
                  rows={4}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Describe your issue in detail (e.g., 'The water cooler in Hostel Block B is leaking water heavily near the stairwell')"
                  disabled={submitting}
                  className="w-full px-4 py-3 bg-[#FAF9F6] dark:bg-[#14201A] border border-[#E5E7EB] dark:border-[#2D3B33] rounded-2xl text-sm font-medium text-[#1F2937] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#D97706]/40 transition-all disabled:opacity-50 resize-none"
                />
              </div>

              {/* Primary CTA Button in Warm Amber Accent (10%) */}
              <button
                type="submit"
                disabled={submitting || !studentName.trim() || !description.trim()}
                className="w-full py-3.5 bg-[#D97706] hover:bg-[#B45309] dark:bg-[#F59E0B] dark:hover:bg-[#D97706] text-white font-extrabold text-sm rounded-2xl shadow-lg shadow-amber-600/25 focus:outline-none focus:ring-2 focus:ring-[#D97706]/40 transition-all duration-200 flex items-center justify-center gap-2 disabled:opacity-50 cursor-pointer"
              >
                {submitting ? (
                  <>
                    <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                    <span>AI is triaging your complaint...</span>
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    <span>Submit Grievance</span>
                  </>
                )}
              </button>
            </form>
          </div>
        ) : (
          /* Success Screen with Copyable Tracking ID */
          <div className="bg-white dark:bg-[#1C2B22] rounded-3xl border border-[#E5E7EB] dark:border-[#2D3B33] shadow-2xl p-6 sm:p-10 text-center animate-slide-up space-y-6">
            
            <div className="w-16 h-16 rounded-full bg-emerald-100 dark:bg-[#2D6A4F]/40 text-[#1B4332] dark:text-[#74C69D] flex items-center justify-center mx-auto shadow-md border border-emerald-200 dark:border-[#2D6A4F]/60">
              <CheckCircle className="w-10 h-10" />
            </div>

            <div>
              <span className="text-xs font-extrabold uppercase tracking-wider text-[#1B4332] dark:text-[#74C69D]">Submission Successful</span>
              <h2 className="text-2xl sm:text-3xl font-black text-[#1F2937] dark:text-white mt-1">Grievance Registered!</h2>
              <p className="text-xs text-[#6B7280] dark:text-[#9CA3AF] font-medium mt-1">
                Your report has been triaged by AI and logged in the campus resolution queue.
              </p>
            </div>

            {/* Copyable Tracking ID Box */}
            <div className="p-6 bg-[#1B4332]/10 dark:bg-[#14201A] rounded-2xl border-2 border-[#1B4332]/20 dark:border-[#2D6A4F]/60 shadow-inner space-y-2">
              <p className="text-xs font-bold text-[#6B7280] dark:text-[#9CA3AF] uppercase tracking-wider">Save This Unique Tracking ID</p>
              <div className="flex items-center justify-center gap-3">
                <span className="text-3xl sm:text-4xl font-black text-[#1B4332] dark:text-[#74C69D] tracking-wider">
                  {submittedData.trackingId}
                </span>
                <button
                  onClick={copyTrackingId}
                  aria-label="Copy Tracking ID to Clipboard"
                  className="p-2.5 rounded-xl bg-white dark:bg-[#1C2B22] border border-[#E5E7EB] dark:border-[#2D3B33] text-[#1B4332] dark:text-[#74C69D] hover:bg-emerald-50 dark:hover:bg-[#2D3B33] focus:outline-none focus:ring-2 focus:ring-[#D97706]/40 shadow-sm transition-all cursor-pointer"
                  title="Copy Tracking ID"
                >
                  {copied ? <Check className="w-5 h-5 text-emerald-600 dark:text-[#74C69D]" /> : <Copy className="w-5 h-5" />}
                </button>
              </div>
              <p className="text-[11px] text-[#1B4332] dark:text-[#74C69D] font-semibold">
                Use this ID anytime on the tracking portal to monitor live resolution progress.
              </p>
            </div>

            {/* AI Reassurance Message */}
            {submittedData.acknowledgmentMessage && (
              <div className="p-4 bg-[#FAF9F6] dark:bg-[#14201A] border border-[#E5E7EB] dark:border-[#2D3B33] rounded-2xl text-left">
                <p className="text-[11px] font-extrabold uppercase tracking-wider text-[#6B7280] dark:text-[#9CA3AF] mb-1 flex items-center gap-1">
                  <Sparkles className="w-3.5 h-3.5 text-[#D97706]" /> AI Reassurance Message
                </p>
                <p className="text-sm font-medium italic text-[#1F2937] dark:text-[#F3F4F6]">
                  "{submittedData.acknowledgmentMessage}"
                </p>
              </div>
            )}

            {/* AI Badges */}
            <div className="flex items-center justify-center gap-3 pt-2">
              <span className="px-3.5 py-1 rounded-full bg-[#1B4332]/10 dark:bg-[#2D6A4F]/30 text-xs font-bold text-[#1B4332] dark:text-[#74C69D] border border-[#1B4332]/20 dark:border-[#2D6A4F]/50 flex items-center gap-1.5">
                <Building className="w-3.5 h-3.5 text-[#1B4332] dark:text-[#74C69D]" /> Dept: {submittedData.department}
              </span>
              <span className="px-3.5 py-1 rounded-full bg-amber-50 dark:bg-amber-950/80 text-xs font-bold text-amber-800 dark:text-amber-300 border border-amber-200 dark:border-amber-800 flex items-center gap-1.5">
                <ShieldAlert className="w-3.5 h-3.5 text-[#D97706] dark:text-[#F59E0B]" /> Priority: {submittedData.priority}
              </span>
            </div>

            {/* Action Buttons */}
            <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-3">
              <button
                onClick={() => navigate(`/track?id=${submittedData.trackingId}`)}
                className="w-full sm:w-auto px-6 py-3 bg-[#D97706] hover:bg-[#B45309] dark:bg-[#F59E0B] dark:hover:bg-[#D97706] text-white font-extrabold text-sm rounded-2xl shadow-lg shadow-amber-600/20 focus:outline-none focus:ring-2 focus:ring-[#D97706]/40 transition-all cursor-pointer flex items-center justify-center gap-2"
              >
                <Search className="w-4 h-4" />
                <span>Track My Complaint</span>
              </button>

              <button
                onClick={() => { setSubmittedData(null); setStudentName(''); setDescription(''); }}
                className="w-full sm:w-auto px-6 py-3 bg-[#E5E7EB]/60 dark:bg-[#2D3B33] hover:bg-[#E5E7EB] dark:hover:bg-[#37473E] text-[#1F2937] dark:text-[#F3F4F6] font-bold text-sm rounded-2xl focus:outline-none focus:ring-2 focus:ring-slate-400 transition-all cursor-pointer"
              >
                Submit Another Issue
              </button>
            </div>

          </div>
        )}

      </main>

    </div>
  );
}
