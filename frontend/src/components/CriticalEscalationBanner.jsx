import React from 'react';
import { AlertTriangle, ChevronRight, ShieldAlert } from 'lucide-react';

export default function CriticalEscalationBanner({ criticalCount, onFilterCritical, isFilterActive }) {
  if (!criticalCount || criticalCount === 0) return null;

  return (
    <div 
      onClick={onFilterCritical}
      className="mb-6 p-4 rounded-2xl bg-gradient-to-r from-red-600 via-rose-600 to-amber-600 text-white shadow-lg shadow-red-500/20 border border-red-400/30 flex items-center justify-between cursor-pointer group hover:scale-[1.01] transition-all duration-300 relative overflow-hidden"
    >
      {/* Background glow effect */}
      <div className="absolute -right-10 -bottom-10 w-40 h-40 bg-white/10 rounded-full blur-2xl pointer-events-none"></div>

      <div className="flex items-center gap-3.5 relative z-10">
        <div className="w-10 h-10 rounded-xl bg-white/20 backdrop-blur-md flex items-center justify-center shrink-0 border border-white/30 group-hover:rotate-6 transition-transform">
          <ShieldAlert className="w-6 h-6 text-white" />
        </div>

        <div>
          <div className="flex items-center gap-2">
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-amber-200"></span>
            </span>
            <h3 className="text-base font-extrabold tracking-wide text-white">
              {criticalCount} Critical Issue{criticalCount > 1 ? 's' : ''} Need Immediate Attention
            </h3>
          </div>
          <p className="text-xs text-rose-100 font-medium mt-0.5">
            High-severity campus emergencies require urgent department action and resolution assignment.
          </p>
        </div>
      </div>

      <div className="flex items-center gap-2 relative z-10 shrink-0">
        <span className="hidden sm:inline-block text-xs font-bold px-3 py-1.5 rounded-xl bg-white/20 backdrop-blur-md border border-white/30 text-white group-hover:bg-white group-hover:text-red-700 transition-all duration-300">
          {isFilterActive ? 'Showing Critical' : 'Filter Critical'}
        </span>
        <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center group-hover:translate-x-1 transition-transform">
          <ChevronRight className="w-5 h-5 text-white" />
        </div>
      </div>
    </div>
  );
}
