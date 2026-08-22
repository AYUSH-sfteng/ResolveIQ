import React from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell, CartesianGrid } from 'recharts';
import { BarChart3, TrendingUp } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

const DEPARTMENT_COLORS = {
  Hostel: '#6366F1',
  Mess: '#F59E0B',
  Academics: '#10B981',
  Infrastructure: '#0D9488',
  Other: '#64748B',
};

export default function DepartmentChart({ byDepartment }) {
  const { effectiveTheme } = useTheme();
  const isDark = effectiveTheme === 'dark';

  if (!byDepartment) return null;

  const data = [
    { name: 'Hostel', count: byDepartment.Hostel || 0 },
    { name: 'Mess', count: byDepartment.Mess || 0 },
    { name: 'Academics', count: byDepartment.Academics || 0 },
    { name: 'Infrastr.', count: byDepartment.Infrastructure || 0, fullName: 'Infrastructure' },
    { name: 'Other', count: byDepartment.Other || 0 },
  ];

  const totalComplaints = Object.values(byDepartment).reduce((acc, curr) => acc + (curr || 0), 0);
  
  // Find top department
  const topDept = Object.entries(byDepartment).reduce((max, entry) => (entry[1] > max[1] ? entry : max), ['None', 0]);

  return (
    <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200/80 dark:border-slate-700 shadow-sm p-5 mb-6 flex flex-col justify-between transition-colors duration-300">
      
      {/* Header with Title & Summary Stat */}
      <div className="flex items-center justify-between pb-3 mb-2 border-b border-slate-100 dark:border-slate-700">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-emerald-50 dark:bg-emerald-950/80 text-emerald-600 dark:text-emerald-400 flex items-center justify-center border border-emerald-100 dark:border-emerald-800">
            <BarChart3 className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-sm font-extrabold text-slate-900 dark:text-white">Department Distribution</h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">Breakdown across campus units</p>
          </div>
        </div>

        {/* Summary Stat Badge */}
        <div className="hidden sm:flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-xs font-bold text-slate-700 dark:text-slate-300">
          <TrendingUp className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
          <span>Top: <strong className="text-emerald-600 dark:text-emerald-400">{topDept[0]} ({topDept[1]})</strong></span>
        </div>
      </div>

      {/* Animated Recharts Bar Chart */}
      <div className="h-44 w-full pt-2">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 10, right: 10, left: -25, bottom: 0 }}>
            <CartesianGrid 
              strokeDasharray="3 3" 
              stroke={isDark ? '#334155' : '#F1F5F9'} 
              vertical={false} 
            />
            <XAxis 
              dataKey="name" 
              tick={{ fontSize: 11, fontWeight: 600, fill: isDark ? '#CBD5E1' : '#64748B' }} 
              axisLine={false} 
              tickLine={false} 
            />
            <YAxis 
              allowDecimals={false} 
              tick={{ fontSize: 11, fill: isDark ? '#94A3B8' : '#94A3B8' }} 
              axisLine={false} 
              tickLine={false} 
            />
            <Tooltip 
              cursor={{ fill: isDark ? 'rgba(51, 65, 85, 0.4)' : 'rgba(241, 245, 249, 0.6)' }}
              contentStyle={{ 
                backgroundColor: isDark ? '#0F172A' : '#0F172A', 
                borderColor: isDark ? '#334155' : '#1E293B', 
                borderRadius: '12px', 
                color: '#FFF',
                fontSize: '12px',
                boxShadow: '0 10px 15px -3px rgba(0,0,0,0.3)'
              }}
              formatter={(value) => [`${value} Grievances`, 'Count']}
              labelFormatter={(label) => label}
            />
            <Bar 
              dataKey="count" 
              radius={[6, 6, 0, 0]}
              isAnimationActive={true}
              animationDuration={800}
            >
              {data.map((entry, index) => {
                const key = entry.fullName || entry.name;
                return (
                  <Cell 
                    key={`cell-${index}`} 
                    fill={DEPARTMENT_COLORS[key] || '#10B981'} 
                  />
                );
              })}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>

    </div>
  );
}
