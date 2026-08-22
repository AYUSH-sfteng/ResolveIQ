import React from 'react';
import { Layers, Clock, AlertCircle, CheckCircle2 } from 'lucide-react';

export default function StatsStrip({ stats, loading }) {
  if (loading) {
    return (
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm animate-pulse h-28">
            <div className="h-4 bg-slate-200 rounded w-1/2 mb-3"></div>
            <div className="h-9 bg-slate-200 rounded w-1/3"></div>
          </div>
        ))}
      </div>
    );
  }

  const total = stats?.total || 0;
  const pending = stats?.byStatus?.Pending || 0;
  const inProgress = stats?.byStatus?.['In Progress'] || 0;
  const resolved = stats?.byStatus?.Resolved || 0;

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
      
      {/* Total Card (Blue top border) */}
      <div className="bg-white p-5 rounded-2xl border border-slate-200/80 border-t-4 border-t-blue-500 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300 relative overflow-hidden group">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-slate-500">Total Grievances</p>
            <h3 className="text-3xl font-extrabold text-slate-900 mt-1 tracking-tight">{total}</h3>
          </div>
          <div className="w-11 h-11 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center border border-blue-100/80 group-hover:scale-110 transition-transform duration-300">
            <Layers className="w-6 h-6" />
          </div>
        </div>
      </div>

      {/* Pending Card (Amber top border) */}
      <div className="bg-white p-5 rounded-2xl border border-slate-200/80 border-t-4 border-t-amber-500 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300 relative overflow-hidden group">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-amber-600">Pending Triage</p>
            <h3 className="text-3xl font-extrabold text-slate-900 mt-1 tracking-tight">{pending}</h3>
          </div>
          <div className="w-11 h-11 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center border border-amber-100/80 group-hover:scale-110 transition-transform duration-300">
            <Clock className="w-6 h-6" />
          </div>
        </div>
      </div>

      {/* In Progress Card (Indigo top border) */}
      <div className="bg-white p-5 rounded-2xl border border-slate-200/80 border-t-4 border-t-indigo-500 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300 relative overflow-hidden group">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-indigo-600">In Resolution</p>
            <h3 className="text-3xl font-extrabold text-slate-900 mt-1 tracking-tight">{inProgress}</h3>
          </div>
          <div className="w-11 h-11 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center border border-indigo-100/80 group-hover:scale-110 transition-transform duration-300">
            <AlertCircle className="w-6 h-6" />
          </div>
        </div>
      </div>

      {/* Resolved Card (Emerald top border) */}
      <div className="bg-white p-5 rounded-2xl border border-slate-200/80 border-t-4 border-t-emerald-500 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300 relative overflow-hidden group">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-emerald-600">Resolved</p>
            <h3 className="text-3xl font-extrabold text-slate-900 mt-1 tracking-tight">{resolved}</h3>
          </div>
          <div className="w-11 h-11 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center border border-emerald-100/80 group-hover:scale-110 transition-transform duration-300">
            <CheckCircle2 className="w-6 h-6" />
          </div>
        </div>
      </div>

    </div>
  );
}
