import React, { useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { trackComplaint } from '../services/api';
import { 
  ArrowLeft, Search, ShieldCheck, CheckCircle2, Clock, 
  AlertCircle, Building, ShieldAlert, Sparkles, MessageSquareQuote, Calendar 
} from 'lucide-react';
import ThemeToggle from '../components/ThemeToggle';

export default function StudentTrack() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [trackingIdInput, setTrackingIdInput] = useState(searchParams.get('id') || '');
  const [complaint, setComplaint] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchTrackingData = async (idToSearch) => {
    if (!idToSearch || !idToSearch.trim()) return;
    setLoading(true);
    setError(null);

    try {
      const result = await trackComplaint(idToSearch);
      setComplaint(result);
    } catch (err) {
      console.error('Tracking lookup failed:', err);
      setComplaint(null);
      setError("We couldn't find that Tracking ID. Please check the code and try again.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const queryId = searchParams.get('id');
    if (queryId) {
      setTrackingIdInput(queryId);
      fetchTrackingData(queryId);
    }
  }, [searchParams]);

  const handleSearch = (e) => {
    e.preventDefault();
    if (!trackingIdInput.trim()) return;
    setSearchParams({ id: trackingIdInput.trim().toUpperCase() });
    fetchTrackingData(trackingIdInput);
  };

  const getStageIndex = (status) => {
    switch (status) {
      case 'In Progress': return 3;
      case 'Resolved': return 4;
      case 'Pending': default: return 2;
    }
  };

  const currentStage = complaint ? getStageIndex(complaint.status) : 1;

  const stages = [
    { title: 'Submitted', desc: 'Grievance received' },
    { title: 'AI Triaged', desc: 'Dept & priority assigned' },
    { title: 'In Progress', desc: 'Assigned to resolver squad' },
    { title: 'Resolved', desc: 'Issue closed & verified' },
  ];

  const formatDate = (dateString) => {
    if (!dateString) return 'Just now';
    try {
      return new Date(dateString).toLocaleString('en-US', {
        month: 'short', day: 'numeric', year: 'numeric', hour: '2-digit', minute: '2-digit'
      });
    } catch (e) {
      return dateString;
    }
  };

  return (
    <div className="min-h-screen bg-[#FAF9F6] dark:bg-[#14201A] text-[#1F2937] dark:text-[#F3F4F6] flex flex-col font-sans selection:bg-[#D97706] selection:text-white relative transition-colors duration-200">
      
      {/* Background radial dot grid */}
      <div className="absolute inset-0 bg-[radial-gradient(#D1D5DB_1px,transparent_1px)] dark:bg-[radial-gradient(#2D3B33_1px,transparent_1px)] [background-size:20px_20px] pointer-events-none"></div>

      {/* Header */}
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
      <main className="relative z-10 max-w-3xl w-full mx-auto px-4 py-10 flex-1">
        
        {/* Search Input Box */}
        <div className="bg-white dark:bg-[#1C2B22] rounded-3xl border border-[#E5E7EB] dark:border-[#2D3B33] shadow-xl p-6 sm:p-8 mb-8 text-center">
          <div className="w-12 h-12 rounded-2xl bg-[#1B4332]/10 dark:bg-[#2D6A4F]/30 text-[#1B4332] dark:text-[#74C69D] flex items-center justify-center mx-auto mb-3 border border-[#1B4332]/20 dark:border-[#2D6A4F]/50 shadow-inner">
            <Search className="w-6 h-6" />
          </div>

          <h1 className="text-2xl sm:text-3xl font-black text-[#1F2937] dark:text-white tracking-tight">Track Your Grievance</h1>
          <p className="text-xs text-[#6B7280] dark:text-[#9CA3AF] font-medium mt-1 mb-6">
            Enter your unique 6-character Tracking ID (e.g. RQ-A3F9K2) to view live resolution updates.
          </p>

          <form onSubmit={handleSearch} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <input
              type="text"
              required
              aria-label="Tracking ID Input"
              value={trackingIdInput}
              onChange={(e) => setTrackingIdInput(e.target.value)}
              placeholder="e.g. RQ-A3F9K2"
              className="flex-1 px-4 py-3 bg-[#FAF9F6] dark:bg-[#14201A] border border-[#E5E7EB] dark:border-[#2D3B33] rounded-2xl text-sm font-extrabold text-[#1F2937] dark:text-white uppercase tracking-widest focus:outline-none focus:ring-2 focus:ring-[#D97706]/40 transition-all text-center sm:text-left"
            />
            <button
              type="submit"
              disabled={loading || !trackingIdInput.trim()}
              aria-label="Search Tracking ID"
              className="px-6 py-3 bg-[#D97706] hover:bg-[#B45309] dark:bg-[#F59E0B] dark:hover:bg-[#D97706] text-white font-extrabold text-sm rounded-2xl shadow-lg shadow-amber-600/20 focus:outline-none focus:ring-2 focus:ring-[#D97706]/40 transition-all cursor-pointer flex items-center justify-center gap-2 disabled:opacity-50"
            >
              {loading ? (
                <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
              ) : (
                <>
                  <Search className="w-4 h-4" />
                  <span>Track Status</span>
                </>
              )}
            </button>
          </form>
        </div>

        {/* Error message */}
        {error && (
          <div className="bg-white dark:bg-[#1C2B22] rounded-3xl border border-red-200 dark:border-red-800/80 p-8 text-center shadow-md text-[#1F2937] dark:text-[#F3F4F6] space-y-2">
            <div className="w-12 h-12 rounded-full bg-red-50 dark:bg-red-950/80 text-red-500 dark:text-red-400 flex items-center justify-center mx-auto mb-2">
              <AlertCircle className="w-6 h-6" />
            </div>
            <h3 className="text-base font-bold text-[#1F2937] dark:text-white">Tracking ID Not Found</h3>
            <p className="text-xs text-[#6B7280] dark:text-[#9CA3AF] font-medium max-w-md mx-auto">{error}</p>
          </div>
        )}

        {/* Tracking Details View */}
        {complaint && (
          <div className="bg-white dark:bg-[#1C2B22] rounded-3xl border border-[#E5E7EB] dark:border-[#2D3B33] shadow-2xl p-6 sm:p-10 space-y-8 animate-slide-up">
            
            {/* Header info */}
            <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-[#E5E7EB] dark:border-[#2D3B33]">
              <div>
                <span className="text-xs font-bold text-[#6B7280] dark:text-[#9CA3AF] uppercase tracking-wider">Tracking Record</span>
                <h2 className="text-2xl font-black text-[#1B4332] dark:text-[#74C69D] tracking-wider mt-0.5">{complaint.trackingId}</h2>
              </div>
              
              <div className="flex items-center gap-2">
                <span className="px-3.5 py-1 rounded-full bg-[#1B4332]/10 dark:bg-[#2D6A4F]/30 border border-[#1B4332]/20 dark:border-[#2D6A4F]/50 text-xs font-bold text-[#1B4332] dark:text-[#74C69D] flex items-center gap-1.5 shadow-sm">
                  <Building className="w-3.5 h-3.5 text-[#1B4332] dark:text-[#74C69D]" /> {complaint.department}
                </span>
                <span className="px-3.5 py-1 rounded-full bg-amber-50 dark:bg-amber-950/80 border border-amber-200 dark:border-amber-800 text-xs font-bold text-amber-800 dark:text-amber-300 flex items-center gap-1.5 shadow-sm">
                  <ShieldAlert className="w-3.5 h-3.5 text-[#D97706] dark:text-[#F59E0B]" /> {complaint.priority}
                </span>
              </div>
            </div>

            {/* Stepper Timeline (4 Stages) */}
            <div className="py-2">
              <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#6B7280] dark:text-[#9CA3AF] mb-6">Resolution Progress</h3>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 relative">
                {stages.map((stage, idx) => {
                  const stageNum = idx + 1;
                  const isCompleted = currentStage > stageNum || (currentStage === 4 && stageNum === 4);
                  const isCurrent = currentStage === stageNum && currentStage !== 4;

                  return (
                    <div 
                      key={stage.title} 
                      className={`p-4 rounded-2xl border text-center transition-all duration-300 relative ${
                        isCompleted
                          ? 'bg-[#1B4332]/10 dark:bg-[#2D6A4F]/30 border-[#1B4332]/30 dark:border-[#2D6A4F]/60 text-[#1B4332] dark:text-[#74C69D] shadow-sm'
                          : isCurrent
                          ? 'bg-amber-50 dark:bg-amber-950/60 border-[#D97706] dark:border-[#F59E0B] text-[#D97706] dark:text-[#F59E0B] shadow-md ring-2 ring-[#D97706]/20'
                          : 'bg-[#FAF9F6] dark:bg-[#14201A] border-[#E5E7EB] dark:border-[#2D3B33] text-[#6B7280] dark:text-[#9CA3AF] opacity-60'
                      }`}
                    >
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center mx-auto mb-2 text-xs font-bold ${
                        isCompleted
                          ? 'bg-[#1B4332] text-white'
                          : isCurrent
                          ? 'bg-[#D97706] text-white animate-pulse'
                          : 'bg-[#E5E7EB] dark:bg-[#2D3B33] text-[#6B7280] dark:text-[#9CA3AF]'
                      }`}>
                        {isCompleted ? <CheckCircle2 className="w-4 h-4" /> : stageNum}
                      </div>

                      <h4 className="text-xs font-black tracking-wide text-[#1F2937] dark:text-white">{stage.title}</h4>
                      <p className="text-[11px] font-medium mt-1 opacity-80 leading-tight">{stage.desc}</p>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Grievance Details & AI Reassurance */}
            <div className="space-y-4 pt-2">
              <div className="p-4 bg-[#FAF9F6] dark:bg-[#14201A] rounded-2xl border border-[#E5E7EB] dark:border-[#2D3B33]">
                <div className="flex items-center justify-between text-xs font-bold text-[#6B7280] dark:text-[#9CA3AF] mb-1">
                  <span>Student: <strong className="text-[#1F2937] dark:text-[#F3F4F6]">{complaint.studentName}</strong></span>
                  <span className="flex items-center gap-1 font-medium text-[#6B7280]">
                    <Calendar className="w-3 h-3" /> {formatDate(complaint.createdAt)}
                  </span>
                </div>
                <p className="text-sm font-medium text-[#1F2937] dark:text-[#F3F4F6] leading-relaxed mt-2">
                  "{complaint.description}"
                </p>
              </div>

              {/* AI Acknowledgment quote box */}
              {complaint.acknowledgmentMessage && (
                <div className="p-4 bg-[#1B4332]/10 dark:bg-[#2D6A4F]/20 border border-[#1B4332]/20 dark:border-[#2D6A4F]/40 rounded-2xl">
                  <p className="text-[11px] font-extrabold uppercase tracking-wider text-[#1B4332] dark:text-[#74C69D] mb-1 flex items-center gap-1">
                    <MessageSquareQuote className="w-3.5 h-3.5 text-[#D97706]" /> AI Response Message
                  </p>
                  <p className="text-xs font-semibold italic text-[#1F2937] dark:text-[#F3F4F6]">
                    "{complaint.acknowledgmentMessage}"
                  </p>
                </div>
              )}
            </div>

          </div>
        )}

      </main>

    </div>
  );
}
