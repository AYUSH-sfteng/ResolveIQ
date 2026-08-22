import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShieldCheck, Lock, ArrowLeft, KeyRound, AlertCircle } from 'lucide-react';
import ThemeToggle from '../components/ThemeToggle';

export default function AdminLogin() {
  const navigate = useNavigate();
  const [passcode, setPasscode] = useState('');
  const [error, setError] = useState(null);

  const HARDCODED_PASSCODE = 'admin123';

  const handleLogin = (e) => {
    e.preventDefault();
    if (passcode.trim() === HARDCODED_PASSCODE) {
      sessionStorage.setItem('resolveiq_admin_authed', 'true');
      navigate('/admin');
    } else {
      setError('Invalid passcode. Please enter the correct resolver passcode.');
    }
  };

  return (
    <div className="min-h-screen bg-[#FAF9F6] dark:bg-[#14201A] text-[#1F2937] dark:text-[#F3F4F6] flex flex-col font-sans selection:bg-[#D97706] selection:text-white relative transition-colors duration-200">
      
      {/* Background overlay */}
      <div className="absolute inset-0 bg-[radial-gradient(#D1D5DB_1px,transparent_1px)] dark:bg-[radial-gradient(#2D3B33_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none opacity-50"></div>

      {/* Navigation Header */}
      <header className="relative z-10 py-5 px-4 sm:px-8 border-b border-[#E5E7EB] dark:border-[#2D3B33] bg-white/90 dark:bg-[#1C2B22]/90 backdrop-blur-md">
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
      <main className="relative z-10 max-w-md w-full mx-auto px-4 py-16 flex-1 flex flex-col justify-center">
        
        <div className="bg-white dark:bg-[#1C2B22] rounded-3xl border border-[#E5E7EB] dark:border-[#2D3B33] shadow-2xl p-8 backdrop-blur-md">
          
          <div className="text-center mb-8">
            <div className="w-14 h-14 rounded-2xl bg-[#1B4332]/10 dark:bg-[#2D6A4F]/30 text-[#1B4332] dark:text-[#74C69D] flex items-center justify-center mx-auto mb-4 border border-[#1B4332]/20 dark:border-[#2D6A4F]/50 shadow-inner">
              <Lock className="w-7 h-7 text-[#D97706] dark:text-[#F59E0B]" />
            </div>
            <h1 className="text-2xl font-black text-[#1F2937] dark:text-white tracking-tight">Resolver Portal Access</h1>
            <p className="text-xs text-[#6B7280] dark:text-[#9CA3AF] font-medium mt-1">
              Enter administrator passcode to access grievance analytics and status controls.
            </p>
          </div>

          {error && (
            <div className="mb-6 p-3.5 bg-red-50 dark:bg-red-950/50 border border-red-200 dark:border-red-800 rounded-2xl flex items-center gap-2 text-xs font-semibold text-red-700 dark:text-red-300">
              <AlertCircle className="w-4 h-4 text-red-500 dark:text-red-400 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-5">
            <div>
              <label className="block text-xs font-bold text-[#1F2937] dark:text-[#F3F4F6] uppercase tracking-wider mb-2">
                Resolver Passcode
              </label>
              <div className="relative">
                <input
                  type="password"
                  required
                  aria-label="Resolver Passcode Input"
                  value={passcode}
                  onChange={(e) => setPasscode(e.target.value)}
                  placeholder="Enter passcode (e.g. admin123)"
                  className="w-full px-4 py-3 pl-11 bg-[#FAF9F6] dark:bg-[#14201A] border border-[#E5E7EB] dark:border-[#2D3B33] rounded-2xl text-sm font-semibold text-[#1F2937] dark:text-white placeholder:text-[#9CA3AF] focus:outline-none focus:ring-2 focus:ring-[#D97706]/40 transition-all"
                />
                <KeyRound className="w-4 h-4 text-[#6B7280] absolute left-4 top-1/2 -translate-y-1/2" />
              </div>
              <p className="text-[11px] text-[#6B7280] dark:text-[#9CA3AF] mt-1.5 font-medium">Demo Passcode: <code className="text-[#1B4332] dark:text-[#74C69D] bg-[#1B4332]/10 dark:bg-[#2D6A4F]/30 px-1.5 py-0.5 rounded">admin123</code></p>
            </div>

            {/* Warm Amber Accent Primary CTA (10%) */}
            <button
              type="submit"
              className="w-full py-3.5 bg-[#D97706] hover:bg-[#B45309] dark:bg-[#F59E0B] dark:hover:bg-[#D97706] text-white font-extrabold text-sm rounded-2xl shadow-lg shadow-amber-600/30 focus:outline-none focus:ring-2 focus:ring-[#D97706]/40 transition-all duration-200 cursor-pointer"
            >
              Authenticate & Enter Dashboard
            </button>
          </form>

        </div>

      </main>

    </div>
  );
}
