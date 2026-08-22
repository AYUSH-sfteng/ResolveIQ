import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, Sparkles, MessageSquarePlus, Lock, Search, ArrowRight } from 'lucide-react';
import ThemeToggle from '../components/ThemeToggle';

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-[#FAF9F6] dark:bg-[#14201A] text-[#1F2937] dark:text-[#F3F4F6] flex flex-col justify-between font-sans selection:bg-[#D97706] selection:text-white relative overflow-hidden transition-colors duration-200">
      
      {/* Background radial dot grid */}
      <div className="absolute inset-0 bg-[radial-gradient(#D1D5DB_1px,transparent_1px)] dark:bg-[radial-gradient(#2D3B33_1px,transparent_1px)] [background-size:20px_20px] pointer-events-none"></div>

      {/* Top Banner Branding */}
      <header className="relative z-10 py-5 px-4 sm:px-8 border-b border-[#E5E7EB] dark:border-[#2D3B33] bg-white/90 dark:bg-[#1C2B22]/90 backdrop-blur-md">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-[#1B4332] dark:bg-[#2D6A4F] flex items-center justify-center text-white shadow-md shadow-emerald-950/20">
              <ShieldCheck className="w-5 h-5 text-emerald-200" />
            </div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl font-black tracking-tight text-[#1F2937] dark:text-white">
                Resolve<span className="text-[#1B4332] dark:text-[#74C69D]">IQ</span>
              </h1>
              <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-[#1B4332]/10 dark:bg-[#2D6A4F]/30 text-[#1B4332] dark:text-[#74C69D] border border-[#1B4332]/20 dark:border-[#2D6A4F]/50">
                Campus Portal
              </span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <ThemeToggle />

            <Link
              to="/track"
              aria-label="Track Grievance with Tracking ID"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold text-[#1F2937] dark:text-[#F3F4F6] hover:text-[#1B4332] dark:hover:text-[#74C69D] bg-[#E5E7EB]/60 dark:bg-[#2D3B33] hover:bg-emerald-50 dark:hover:bg-[#37473E] border border-[#E5E7EB] dark:border-[#2D3B33] focus:outline-none focus:ring-2 focus:ring-[#D97706]/40 transition-all duration-200"
            >
              <Search className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Track Grievance</span>
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <main className="relative z-10 max-w-5xl mx-auto px-4 py-12 sm:py-16 text-center flex-1 flex flex-col justify-center">
        
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#1B4332]/10 dark:bg-[#2D6A4F]/25 border border-[#1B4332]/20 dark:border-[#2D6A4F]/50 text-[#1B4332] dark:text-[#74C69D] text-xs font-bold mx-auto mb-6 shadow-sm">
          <Sparkles className="w-3.5 h-3.5 text-[#D97706] dark:text-[#F59E0B] animate-pulse" />
          <span>AI-Powered Campus Resolution Platform</span>
        </div>

        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-[#1F2937] dark:text-white tracking-tight leading-tight max-w-3xl mx-auto">
          Every voice heard.<br />
          <span className="bg-gradient-to-r from-[#1B4332] via-[#2D6A4F] to-[#1F2937] dark:from-[#74C69D] dark:via-[#95D5B2] dark:to-white bg-clip-text text-transparent">
            Every issue resolved.
          </span>
        </h1>

        <p className="mt-4 text-base sm:text-lg text-[#6B7280] dark:text-[#9CA3AF] max-w-2xl mx-auto font-medium">
          Select your portal below to submit a campus grievance or log into the administrative resolution dashboard.
        </p>

        {/* Two Main Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-10 text-left">
          
          {/* Student Card with Warm Amber Primary Action Focus */}
          <Link
            to="/report"
            aria-label="Open Student Portal to Report an Issue"
            className="bg-white dark:bg-[#1C2B22] rounded-3xl p-8 border border-[#E5E7EB] dark:border-[#2D3B33] shadow-md hover:shadow-xl hover:-translate-y-1.5 focus:outline-none focus:ring-2 focus:ring-[#D97706]/40 transition-all duration-300 relative group overflow-hidden flex flex-col justify-between"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/10 dark:bg-amber-500/10 rounded-full -mr-10 -mt-10 group-hover:scale-110 transition-transform duration-300"></div>

            <div>
              <div className="w-14 h-14 rounded-2xl bg-[#D97706] dark:bg-[#F59E0B] text-white flex items-center justify-center shadow-lg shadow-amber-600/30 mb-6 group-hover:scale-105 transition-transform duration-300">
                <MessageSquarePlus className="w-7 h-7" />
              </div>

              <span className="text-xs font-extrabold uppercase tracking-wider text-[#D97706] dark:text-[#F59E0B]">Student Portal</span>
              <h3 className="text-2xl font-black text-[#1F2937] dark:text-white mt-1 mb-3">Report an Issue</h3>

              <p className="text-sm text-[#6B7280] dark:text-[#9CA3AF] leading-relaxed font-medium">
                Submit your hostel, mess, academic, or infrastructure grievance in plain language. Get instant AI triage, severity rating, and a unique Tracking ID.
              </p>
            </div>

            <div className="mt-8 flex items-center justify-between pt-4 border-t border-[#E5E7EB] dark:border-[#2D3B33]">
              <span className="text-xs font-bold text-[#D97706] dark:text-[#F59E0B] group-hover:underline flex items-center gap-1">
                File a Grievance
              </span>
              <div className="w-9 h-9 rounded-full bg-amber-500/15 text-[#D97706] dark:text-[#F59E0B] flex items-center justify-center group-hover:translate-x-1 transition-transform">
                <ArrowRight className="w-4 h-4" />
              </div>
            </div>
          </Link>

          {/* Admin Card */}
          <Link
            to="/admin-login"
            aria-label="Open Administrator Portal Access"
            className="bg-white dark:bg-[#1C2B22] rounded-3xl p-8 border border-[#E5E7EB] dark:border-[#2D3B33] shadow-md hover:shadow-xl hover:-translate-y-1.5 focus:outline-none focus:ring-2 focus:ring-[#1B4332]/40 transition-all duration-300 relative group overflow-hidden flex flex-col justify-between"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-[#1B4332]/10 dark:bg-[#2D6A4F]/20 rounded-full -mr-10 -mt-10 group-hover:scale-110 transition-transform duration-300"></div>

            <div>
              <div className="w-14 h-14 rounded-2xl bg-[#1B4332] dark:bg-[#2D6A4F] text-white flex items-center justify-center shadow-lg shadow-emerald-950/20 mb-6 group-hover:scale-105 transition-transform duration-300">
                <Lock className="w-7 h-7 text-amber-400" />
              </div>

              <span className="text-xs font-extrabold uppercase tracking-wider text-[#1B4332] dark:text-[#74C69D]">Department Resolvers</span>
              <h3 className="text-2xl font-black text-[#1F2937] dark:text-white mt-1 mb-3">Administrator Access</h3>

              <p className="text-sm text-[#6B7280] dark:text-[#9CA3AF] leading-relaxed font-medium">
                Passcode-gated resolver dashboard. Access analytics metrics, department distribution charts, AI recommended resolution actions, and status updates.
              </p>
            </div>

            <div className="mt-8 flex items-center justify-between pt-4 border-t border-[#E5E7EB] dark:border-[#2D3B33]">
              <span className="text-xs font-bold text-[#1F2937] dark:text-[#F3F4F6] group-hover:underline flex items-center gap-1">
                Resolver Dashboard Login
              </span>
              <div className="w-9 h-9 rounded-full bg-[#1B4332]/10 dark:bg-[#2D6A4F]/30 text-[#1B4332] dark:text-[#74C69D] flex items-center justify-center group-hover:translate-x-1 transition-transform">
                <ArrowRight className="w-4 h-4" />
              </div>
            </div>
          </Link>

        </div>

        {/* Direct Track Link */}
        <div className="mt-12 text-center">
          <p className="text-sm text-[#6B7280] dark:text-[#9CA3AF] font-medium">
            Already filed a complaint?{' '}
            <Link to="/track" className="text-[#D97706] dark:text-[#F59E0B] font-bold hover:underline inline-flex items-center gap-1">
              <Search className="w-3.5 h-3.5" /> Track issue status with Tracking ID
            </Link>
          </p>
        </div>

      </main>

      {/* Footer */}
      <footer className="relative z-10 py-6 px-4 text-center text-xs text-[#6B7280] dark:text-[#9CA3AF] border-t border-[#E5E7EB] dark:border-[#2D3B33] bg-white/50 dark:bg-[#14201A]/50 backdrop-blur-md">
        <p>© 2026 ResolveIQ Campus Grievance System — Powered by Spring Boot 3 & Gemini AI</p>
      </footer>

    </div>
  );
}
