import React from 'react';
import { Filter, RotateCcw, Building2, CheckCircle } from 'lucide-react';

export default function FilterBar({ department, setDepartment, status, setStatus, resultCount, onReset }) {
  const isFiltered = department !== 'ALL' || status !== 'ALL';

  return (
    <div className="bg-white rounded-xl border border-slate-200/80 shadow-sm p-4 mb-6 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
      
      <div className="flex items-center gap-2 text-slate-700 font-semibold text-sm">
        <Filter className="w-4 h-4 text-blue-600" />
        <span>Filter Grievances</span>
        <span className="text-xs text-slate-400 font-normal">({resultCount} records)</span>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        {/* Department Filter */}
        <div className="flex items-center gap-1.5 bg-slate-50 px-3 py-1.5 border border-slate-200 rounded-lg">
          <Building2 className="w-3.5 h-3.5 text-slate-400" />
          <select
            value={department}
            onChange={(e) => setDepartment(e.target.value)}
            className="bg-transparent text-xs font-semibold text-slate-700 focus:outline-none cursor-pointer"
          >
            <option value="ALL">All Departments</option>
            <option value="Hostel">Hostel</option>
            <option value="Mess">Mess</option>
            <option value="Academics">Academics</option>
            <option value="Infrastructure">Infrastructure</option>
            <option value="Other">Other</option>
          </select>
        </div>

        {/* Status Filter */}
        <div className="flex items-center gap-1.5 bg-slate-50 px-3 py-1.5 border border-slate-200 rounded-lg">
          <CheckCircle className="w-3.5 h-3.5 text-slate-400" />
          <select
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            className="bg-transparent text-xs font-semibold text-slate-700 focus:outline-none cursor-pointer"
          >
            <option value="ALL">All Statuses</option>
            <option value="Pending">Pending</option>
            <option value="In Progress">In Progress</option>
            <option value="Resolved">Resolved</option>
          </select>
        </div>

        {/* Reset Button */}
        {isFiltered && (
          <button
            onClick={onReset}
            className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-medium text-slate-600 hover:text-slate-900 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors cursor-pointer"
          >
            <RotateCcw className="w-3 h-3" />
            <span>Reset</span>
          </button>
        )}
      </div>

    </div>
  );
}
