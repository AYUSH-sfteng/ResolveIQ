import React, { useState } from 'react';
import { Send, Bot, CheckCircle, Sparkles, Building, ShieldAlert, X, Lightbulb, MessageSquareQuote } from 'lucide-react';

export default function ComplaintForm({ onSubmit, submitting, lastCreated }) {
  const [studentName, setStudentName] = useState('');
  const [description, setDescription] = useState('');
  const [showResultModal, setShowResultModal] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!studentName.trim() || !description.trim()) return;

    await onSubmit(studentName, description);
    setShowResultModal(true);
    setStudentName('');
    setDescription('');
  };

  const getPriorityBadgeStyle = (priority) => {
    switch (priority) {
      case 'Critical':
        return 'bg-red-50 text-red-700 border-red-200 ring-2 ring-red-500/20';
      case 'High':
        return 'bg-amber-50 text-amber-800 border-amber-200 ring-2 ring-amber-500/20';
      case 'Medium':
        return 'bg-yellow-50 text-yellow-800 border-yellow-200 ring-2 ring-yellow-500/20';
      case 'Low':
      default:
        return 'bg-emerald-50 text-emerald-800 border-emerald-200 ring-2 ring-emerald-500/20';
    }
  };

  const getPriorityDot = (priority) => {
    switch (priority) {
      case 'Critical': return 'bg-red-500';
      case 'High': return 'bg-amber-500';
      case 'Medium': return 'bg-yellow-500';
      case 'Low': default: return 'bg-emerald-500';
    }
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200/80 shadow-md p-6 mb-8 relative hover:shadow-lg transition-all duration-300">
      
      <div className="flex items-center justify-between pb-4 mb-4 border-b border-slate-100">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center font-bold shadow-inner border border-indigo-100">
            <Bot className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-slate-900">Submit Campus Grievance</h2>
            <p className="text-xs text-slate-500">Instant AI Triage, Priority Classification & Suggested Resolution</p>
          </div>
        </div>

        <span className="hidden sm:flex items-center gap-1.5 text-xs font-bold text-indigo-700 bg-indigo-50 border border-indigo-200 px-3 py-1 rounded-full">
          <Sparkles className="w-3.5 h-3.5 text-indigo-600 animate-pulse" /> AI Triage Engine
        </span>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="md:col-span-1">
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
              Student Name <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              required
              value={studentName}
              onChange={(e) => setStudentName(e.target.value)}
              placeholder="e.g. Alex Rivera"
              disabled={submitting}
              className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500/40 focus:bg-white transition-all disabled:opacity-50"
            />
          </div>

          <div className="md:col-span-2">
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
              Grievance Description <span className="text-red-500">*</span>
            </label>
            <textarea
              required
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Describe your issue in plain language (e.g. 'The air conditioner in room 302 is leaking water' or 'Mess dinner had undercooked food')"
              disabled={submitting}
              className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500/40 focus:bg-white transition-all disabled:opacity-50 resize-none"
            />
          </div>
        </div>

        <div className="flex items-center justify-end pt-2">
          <button
            type="submit"
            disabled={submitting || !studentName.trim() || !description.trim()}
            className="inline-flex items-center gap-2 px-6 py-2.5 bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-700 hover:to-violet-700 active:scale-[0.99] text-white font-bold text-sm rounded-xl shadow-md shadow-indigo-500/20 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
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
        </div>
      </form>

      {/* AI Response Modal / Reveal Card */}
      {showResultModal && lastCreated && (
        <div className="mt-6 p-5 bg-gradient-to-r from-indigo-50/90 via-slate-50 to-violet-50/90 border border-indigo-200/90 rounded-2xl animate-slide-up relative shadow-sm">
          <button 
            onClick={() => setShowResultModal(false)}
            className="absolute top-3 right-3 text-slate-400 hover:text-slate-600 transition-colors p-1.5 rounded-full hover:bg-white/60"
          >
            <X className="w-4 h-4" />
          </button>

          <div className="flex items-start gap-3.5">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-600 to-violet-600 text-white flex items-center justify-center shrink-0 shadow-md">
              <CheckCircle className="w-6 h-6" />
            </div>
            
            <div className="space-y-3 flex-1">
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-extrabold uppercase tracking-wider text-indigo-700">AI Triage Complete</span>
                  <span className="text-xs text-slate-400">• Complaint #{lastCreated.id}</span>
                </div>
                <h4 className="text-base font-bold text-slate-900">Grievance Registered & AI Triage Generated!</h4>
              </div>

              {/* Badges strip */}
              <div className="flex flex-wrap items-center gap-2.5 pt-0.5">
                <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-slate-200 text-xs font-bold text-slate-800 shadow-sm">
                  <Building className="w-3.5 h-3.5 text-indigo-600" />
                  <span>Dept: <strong className="text-indigo-700">{lastCreated.department}</strong></span>
                </div>

                <div className={`flex items-center gap-1.5 px-3 py-1 rounded-full border text-xs font-bold shadow-sm ${getPriorityBadgeStyle(lastCreated.priority)}`}>
                  <span className={`w-2 h-2 rounded-full ${getPriorityDot(lastCreated.priority)}`}></span>
                  <span>Priority: {lastCreated.priority}</span>
                </div>
              </div>

              {/* Reassurance quote box */}
              {lastCreated.acknowledgmentMessage && (
                <div className="p-3 bg-white/90 rounded-xl border border-indigo-100 shadow-sm">
                  <p className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-1 flex items-center gap-1">
                    <MessageSquareQuote className="w-3.5 h-3.5 text-indigo-500" /> AI Acknowledgment Message
                  </p>
                  <p className="text-sm font-medium italic text-slate-800">
                    "{lastCreated.acknowledgmentMessage}"
                  </p>
                </div>
              )}

              {/* AI Suggested Action Callout Box */}
              {lastCreated.suggestedAction && (
                <div className="p-3 bg-amber-50/90 border border-amber-200/90 rounded-xl text-amber-900 shadow-sm">
                  <div className="flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-amber-800 mb-1">
                    <Lightbulb className="w-4 h-4 text-amber-600" />
                    <span>AI Suggested Resolution Action</span>
                  </div>
                  <p className="text-xs font-semibold leading-relaxed text-amber-950">
                    {lastCreated.suggestedAction}
                  </p>
                </div>
              )}

            </div>
          </div>
        </div>
      )}

    </div>
  );
}
