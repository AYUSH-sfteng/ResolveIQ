import React, { useState } from 'react';
import { 
  Home, Utensils, BookOpen, Wrench, Circle, 
  Clock, ShieldAlert, ChevronDown, MessageSquareQuote, User, Calendar, Lightbulb 
} from 'lucide-react';

export default function ComplaintTable({ complaints, loading, onStatusChange }) {
  const [expandedId, setExpandedId] = useState(null);
  const [updatingId, setUpdatingId] = useState(null);

  const getDeptTag = (dept) => {
    switch (dept) {
      case 'Hostel':
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-indigo-50 text-indigo-700 border border-indigo-200 shadow-sm">
            <Home className="w-3.5 h-3.5 text-indigo-600" />
            <span>Hostel</span>
          </span>
        );
      case 'Mess':
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-amber-50 text-amber-800 border border-amber-200 shadow-sm">
            <Utensils className="w-3.5 h-3.5 text-amber-600" />
            <span>Mess</span>
          </span>
        );
      case 'Academics':
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-blue-50 text-blue-700 border border-blue-200 shadow-sm">
            <BookOpen className="w-3.5 h-3.5 text-blue-600" />
            <span>Academics</span>
          </span>
        );
      case 'Infrastructure':
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-teal-50 text-teal-800 border border-teal-200 shadow-sm">
            <Wrench className="w-3.5 h-3.5 text-teal-600" />
            <span>Infrastructure</span>
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-slate-100 text-slate-700 border border-slate-200 shadow-sm">
            <Circle className="w-3.5 h-3.5 text-slate-500" />
            <span>Other</span>
          </span>
        );
    }
  };

  const getPriorityBadge = (priority) => {
    switch (priority) {
      case 'Critical':
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-red-50 text-red-700 border border-red-200 shadow-sm">
            <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse"></span>
            <span>Critical</span>
          </span>
        );
      case 'High':
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-amber-50 text-amber-800 border border-amber-200 shadow-sm">
            <span className="w-2 h-2 rounded-full bg-amber-500"></span>
            <span>High</span>
          </span>
        );
      case 'Medium':
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-yellow-50 text-yellow-800 border border-yellow-200 shadow-sm">
            <span className="w-2 h-2 rounded-full bg-yellow-500"></span>
            <span>Medium</span>
          </span>
        );
      case 'Low':
      default:
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-emerald-50 text-emerald-800 border border-emerald-200 shadow-sm">
            <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
            <span>Low</span>
          </span>
        );
    }
  };

  const getStatusBadgeStyle = (status) => {
    switch (status) {
      case 'Pending':
        return 'bg-amber-50 text-amber-700 border-amber-200';
      case 'In Progress':
        return 'bg-indigo-50 text-indigo-700 border-indigo-200';
      case 'Resolved':
        return 'bg-emerald-50 text-emerald-700 border-emerald-200';
      default:
        return 'bg-slate-50 text-slate-700 border-slate-200';
    }
  };

  const handleStatusSelect = async (id, newStatus) => {
    setUpdatingId(id);
    await onStatusChange(id, newStatus);
    setUpdatingId(null);
  };

  const formatDate = (dateString) => {
    if (!dateString) return 'Just now';
    try {
      const date = new Date(dateString);
      return date.toLocaleString('en-US', {
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      });
    } catch (e) {
      return dateString;
    }
  };

  if (loading) {
    return (
      <div className="bg-white rounded-2xl border border-slate-200 p-8 text-center space-y-4 shadow-sm">
        <div className="w-8 h-8 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin mx-auto"></div>
        <p className="text-sm font-medium text-slate-500">Loading campus grievances...</p>
      </div>
    );
  }

  if (!complaints || complaints.length === 0) {
    return (
      <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center shadow-sm">
        <div className="w-12 h-12 rounded-2xl bg-slate-100 text-slate-400 flex items-center justify-center mx-auto mb-3">
          <Clock className="w-6 h-6" />
        </div>
        <h3 className="text-base font-bold text-slate-900">No Grievances Found</h3>
        <p className="text-xs text-slate-500 mt-1">Try resetting your search filters or submit a new grievance above.</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {complaints.map((item) => {
        const isExpanded = expandedId === item.id;
        const isUpdating = updatingId === item.id;

        return (
          <div 
            key={item.id} 
            className="bg-white rounded-2xl border border-slate-200/80 p-5 lg:p-6 shadow-sm hover:shadow-lg transition-all duration-300 relative group"
          >
            <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4">
              
              {/* Left Column: Student, Date & Badges */}
              <div className="space-y-3 flex-1">
                
                {/* Header line: Student, Date, Dept & Priority */}
                <div className="flex flex-wrap items-center justify-between gap-2.5">
                  <div className="flex items-center gap-2.5">
                    <div className="w-9 h-9 rounded-xl bg-slate-100 text-indigo-600 flex items-center justify-center font-bold text-xs shrink-0 border border-slate-200">
                      <User className="w-4 h-4 text-indigo-600" />
                    </div>
                    <div>
                      <h4 className="text-sm font-extrabold text-slate-900 group-hover:text-indigo-600 transition-colors duration-200">
                        {item.studentName}
                      </h4>
                      <p className="text-xs text-slate-400 flex items-center gap-1 mt-0.5 font-medium">
                        <Calendar className="w-3 h-3" />
                        <span>{formatDate(item.createdAt)}</span>
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    {getDeptTag(item.department)}
                    {getPriorityBadge(item.priority)}
                  </div>
                </div>

                {/* Grievance Description */}
                <div className="pt-1">
                  <p className="text-sm text-slate-800 leading-relaxed font-medium">
                    {isExpanded || item.description.length <= 130 
                      ? item.description 
                      : `${item.description.slice(0, 130)}...`}
                    {item.description.length > 130 && (
                      <button 
                        onClick={() => setExpandedId(isExpanded ? null : item.id)}
                        className="ml-1.5 text-xs text-indigo-600 font-bold hover:underline cursor-pointer"
                      >
                        {isExpanded ? 'Show less' : 'Read full'}
                      </button>
                    )}
                  </p>
                </div>

                {/* AI Reassurance Message */}
                {item.acknowledgmentMessage && (
                  <div className="flex items-start gap-2 text-xs italic text-slate-700 bg-slate-50 border border-slate-200/80 p-3 rounded-xl">
                    <MessageSquareQuote className="w-4 h-4 text-indigo-500 shrink-0 mt-0.5" />
                    <span>"{item.acknowledgmentMessage}"</span>
                  </div>
                )}

                {/* AI Suggested Action Callout Box */}
                {item.suggestedAction && (
                  <div className="p-3 bg-amber-50/80 border border-amber-200/80 rounded-xl text-amber-950 flex items-start gap-2">
                    <Lightbulb className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                    <div>
                      <span className="text-[11px] font-extrabold uppercase tracking-wider text-amber-800 block mb-0.5">
                        AI Recommended Action
                      </span>
                      <p className="text-xs font-semibold leading-relaxed">
                        {item.suggestedAction}
                      </p>
                    </div>
                  </div>
                )}

              </div>

              {/* Right Column: Status Action Dropdown */}
              <div className="flex items-center justify-between lg:justify-end gap-3 pt-3 lg:pt-0 border-t lg:border-t-0 border-slate-100 shrink-0">
                <span className="lg:hidden text-xs font-bold text-slate-500">Status:</span>
                
                <div className="relative inline-block">
                  <select
                    value={item.status}
                    disabled={isUpdating}
                    onChange={(e) => handleStatusSelect(item.id, e.target.value)}
                    className={`appearance-none px-3.5 py-2 pr-9 rounded-xl text-xs font-extrabold border cursor-pointer focus:outline-none focus:ring-2 focus:ring-indigo-500/30 transition-all duration-300 ${getStatusBadgeStyle(item.status)} disabled:opacity-50`}
                  >
                    <option value="Pending">Pending</option>
                    <option value="In Progress">In Progress</option>
                    <option value="Resolved">Resolved</option>
                  </select>
                  <ChevronDown className="w-4 h-4 text-slate-500 absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                </div>
              </div>

            </div>
          </div>
        );
      })}
    </div>
  );
}
