import React, { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../components/Header';
import StatsStrip from '../components/StatsStrip';
import CriticalEscalationBanner from '../components/CriticalEscalationBanner';
import DepartmentChart from '../components/DepartmentChart';
import ComplaintForm from '../components/ComplaintForm';
import FilterBar from '../components/FilterBar';
import ComplaintTable from '../components/ComplaintTable';
import { getComplaints, createComplaint, updateComplaintStatus, getStats } from '../services/api';
import { RefreshCw, AlertCircle, LogOut } from 'lucide-react';

export default function AdminDashboard() {
  const navigate = useNavigate();
  const [complaints, setComplaints] = useState([]);
  const [stats, setStats] = useState(null);
  const [department, setDepartment] = useState('ALL');
  const [status, setStatus] = useState('ALL');
  const [criticalOnly, setCriticalOnly] = useState(false);
  
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [lastCreated, setLastCreated] = useState(null);
  const [error, setError] = useState(null);

  // Auth gate check
  useEffect(() => {
    const isAuthed = sessionStorage.getItem('resolveiq_admin_authed') === 'true';
    if (!isAuthed) {
      navigate('/admin-login');
    }
  }, [navigate]);

  const handleLogout = () => {
    sessionStorage.removeItem('resolveiq_admin_authed');
    navigate('/');
  };

  const loadData = useCallback(async () => {
    try {
      setError(null);
      const [complaintsData, statsData] = await Promise.all([
        getComplaints(department, status),
        getStats(),
      ]);
      setComplaints(complaintsData);
      setStats(statsData);
    } catch (err) {
      console.error('Failed to fetch data from backend:', err);
      setError('Unable to connect to backend server. Make sure Spring Boot backend is running on port 8080.');
    } finally {
      setLoading(false);
    }
  }, [department, status]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const handleCreateComplaint = async (studentName, description) => {
    setSubmitting(true);
    try {
      const newComplaint = await createComplaint(studentName, description);
      setLastCreated(newComplaint);
      await loadData();
    } catch (err) {
      console.error('Failed to create complaint:', err);
      setError('Failed to submit grievance. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleStatusChange = async (id, newStatus) => {
    try {
      setComplaints((prev) =>
        prev.map((item) => (item.id === id ? { ...item, status: newStatus } : item))
      );
      await updateComplaintStatus(id, newStatus);
      const updatedStats = await getStats();
      setStats(updatedStats);
    } catch (err) {
      console.error('Failed to update status:', err);
      loadData();
    }
  };

  const handleResetFilters = () => {
    setDepartment('ALL');
    setStatus('ALL');
    setCriticalOnly(false);
  };

  // Critical escalation calculation
  const criticalComplaints = complaints.filter(
    (c) => c.priority === 'Critical' && c.status !== 'Resolved'
  );
  const criticalCount = criticalComplaints.length;

  const handleToggleCriticalFilter = () => {
    setCriticalOnly((prev) => !prev);
  };

  const displayedComplaints = criticalOnly
    ? complaints.filter((c) => c.priority === 'Critical')
    : complaints;

  return (
    <div className="min-h-screen flex flex-col font-sans selection:bg-indigo-500 selection:text-white">
      
      {/* Header with Logout Button */}
      <div className="relative">
        <Header />
        <div className="absolute right-4 sm:right-8 top-4 z-40">
          <button
            onClick={handleLogout}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-bold border border-white/20 backdrop-blur-md transition-colors cursor-pointer"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Logout</span>
          </button>
        </div>
      </div>

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {/* Connection Error Alert */}
        {error && (
          <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-2xl flex items-center justify-between text-red-800 text-sm font-semibold shadow-sm">
            <div className="flex items-center gap-2.5">
              <AlertCircle className="w-5 h-5 text-red-600 shrink-0" />
              <span>{error}</span>
            </div>
            <button 
              onClick={loadData}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-red-100 hover:bg-red-200 text-red-900 rounded-xl text-xs font-bold transition-colors cursor-pointer"
            >
              <RefreshCw className="w-3.5 h-3.5" /> Retry Connection
            </button>
          </div>
        )}

        {/* Critical Escalation Alert Banner */}
        <CriticalEscalationBanner 
          criticalCount={criticalCount} 
          onFilterCritical={handleToggleCriticalFilter}
          isFilterActive={criticalOnly}
        />

        {/* Top Strip: Stat Cards + Department Chart */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-2">
          <div className="lg:col-span-2">
            <StatsStrip stats={stats} loading={loading} />
          </div>
          <div className="lg:col-span-1">
            <DepartmentChart byDepartment={stats?.byDepartment} />
          </div>
        </div>

        {/* Complaint Submission Form */}
        <ComplaintForm 
          onSubmit={handleCreateComplaint} 
          submitting={submitting} 
          lastCreated={lastCreated} 
        />

        {/* Filter Bar */}
        <FilterBar 
          department={department}
          setDepartment={setDepartment}
          status={status}
          setStatus={setStatus}
          resultCount={displayedComplaints.length}
          onReset={handleResetFilters}
        />

        {/* Grievances List / Cards */}
        <ComplaintTable 
          complaints={displayedComplaints}
          loading={loading}
          onStatusChange={handleStatusChange}
        />

      </main>

      <footer className="bg-white/80 border-t border-slate-200 py-6 text-center text-xs text-slate-500 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-2">
          <p className="font-medium">© 2026 ResolveIQ — Administrator Resolver Dashboard</p>
          <div className="flex items-center gap-4 text-slate-400 font-semibold">
            <span>Spring Boot 3.3</span>
            <span>•</span>
            <span>Gemini AI API</span>
            <span>•</span>
            <span>React Router</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
