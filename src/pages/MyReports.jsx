import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useInterviewRep } from '../interview/hook/interviewCustomHook';

// Maximum saved reports allowed per user (matches backend MAX_SAVED_REPORTS = 4)
const MAX_SAVED_REPORTS = 4;

const MyReports = () => {
  const navigate = useNavigate();

  // Get saved reports list, loading state, and fetch function from custom hook
  const { reports, loading, getAllReportinterview } = useInterviewRep();

  // Fetch all reports for the logged-in user when the page loads
  useEffect(() => {
    getAllReportinterview();
  }, []);

  // Delete a specific report and refresh the list
  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      'Are you sure you want to delete this report?'
    );
    if (!confirmDelete) return;

    try {
      await axios.delete(`http://localhost:3000/api/interviewRouter/${id}`, {
        withCredentials: true, // Send auth cookie
      });

      // Reload the updated reports list from backend
      await getAllReportinterview();
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to delete the report.');
    }
  };

  // Safe array fallback so .length and .map() never crash
  const reportList = reports || [];
  const isStorageFull = reportList.length >= MAX_SAVED_REPORTS;

  // Dynamic badge styling based on match score
  const getScoreBadge = (score) => {
    if (score >= 80) {
      return 'bg-emerald-500/10 text-emerald-400 border-emerald-500/25';
    }
    if (score >= 60) {
      return 'bg-amber-500/10 text-amber-400 border-amber-500/25';
    }
    return 'bg-red-500/10 text-red-400 border-red-500/25';
  };

  // Dynamic progress bar gradient based on match score
  const getScoreBar = (score) => {
    if (score >= 80) return 'from-emerald-500 to-teal-400';
    if (score >= 60) return 'from-amber-500 to-yellow-400';
    return 'from-red-600 to-rose-400';
  };

  // 1. Loading Screen (matches Home.jsx & InterviewReport.jsx)
  if (loading) {
    return (
      <div className="min-h-screen bg-[#09090b] text-zinc-200 flex flex-col items-center justify-center gap-3 px-4">
        <div className="w-9 h-9 rounded-full border-2 border-zinc-800 border-t-red-500 animate-spin" />
        <p className="text-sm font-medium text-zinc-400">
          Loading your saved reports...
        </p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#09090b] text-zinc-100 relative overflow-x-hidden pb-16 selection:bg-red-500/30 selection:text-red-100">
      {/* Same Ambient Red Glow & Grid Background as Home.jsx */}
      <div className="pointer-events-none fixed inset-x-0 top-0 h-[440px] bg-[radial-gradient(ellipse_60%_50%_at_50%_-10%,rgba(239,68,68,0.18),transparent)]" />
      <div className="pointer-events-none fixed inset-0 bg-[linear-gradient(to_right,#27272a1a_1px,transparent_1px),linear-gradient(to_bottom,#27272a1a_1px,transparent_1px)] bg-[size:40px_40px]" />

      {/* Top Navigation Bar */}
      <header className="sticky top-0 z-30 bg-[#09090b]/85 backdrop-blur-xl border-b border-zinc-800/80 shadow-lg shadow-black/20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
          {/* Left: Back Button + Page Title */}
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => navigate('/')}
              className="flex items-center gap-1.5 px-3 py-2 text-xs sm:text-sm font-semibold text-zinc-200 bg-zinc-900 hover:bg-zinc-800 border border-zinc-700/80 hover:border-zinc-600 rounded-xl transition-all duration-200 active:scale-95 cursor-pointer shrink-0"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
              </svg>
              <span>Home</span>
            </button>

            <div className="min-w-0">
              <p className="text-[10px] uppercase tracking-wider text-red-400 font-semibold">
                Dashboard
              </p>
              <h1 className="text-sm sm:text-base font-bold text-white truncate">
                My Reports ({reportList.length} / {MAX_SAVED_REPORTS})
              </h1>
            </div>
          </div>

          {/* Right: New Report Button (disabled visually when 4/4 saved) */}
          <button
            type="button"
            disabled={isStorageFull}
            onClick={() => navigate('/')}
            title={
              isStorageFull
                ? 'Delete an old report to generate a new one (Max 4 saved).'
                : 'Generate a new report'
            }
            className={`flex items-center gap-1.5 px-3.5 sm:px-4 py-2 text-xs sm:text-sm font-semibold rounded-xl transition-all duration-200 shrink-0 ${
              isStorageFull
                ? 'bg-zinc-800 text-zinc-500 border border-zinc-700 cursor-not-allowed'
                : 'text-white bg-linear-to-r from-red-600 to-rose-500 hover:from-red-500 hover:to-rose-400 shadow-lg shadow-red-600/25 active:scale-95 cursor-pointer'
            }`}
          >
            <span>{isStorageFull ? 'Limit Reached (4/4)' : '+ New Report'}</span>
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 pt-8 sm:pt-10">
        {/* Section Heading */}
        <div className="mb-6">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
            Saved Interview Reports
          </h2>
          <p className="text-sm text-zinc-400 mt-1.5">
            Review your past analyses, check match scores, or remove old reports (maximum {MAX_SAVED_REPORTS} saved).
          </p>
        </div>

        {/* Storage Full Warning Banner (shown only when 4/4 reports exist) */}
        {isStorageFull && (
          <div className="mb-6 flex items-start gap-3 bg-amber-500/10 border border-amber-500/30 text-amber-300 rounded-xl px-4 py-3 text-xs sm:text-sm">
            <svg className="w-5 h-5 shrink-0 mt-0.5 text-amber-400" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z" />
            </svg>
            <p className="leading-relaxed">
              <strong className="font-semibold text-amber-200">Storage full ({reportList.length}/{MAX_SAVED_REPORTS}):</strong>{' '}
              You can only keep up to {MAX_SAVED_REPORTS} reports saved. Please delete an old report before generating a new one.
            </p>
          </div>
        )}

        {/* Empty State (if no reports exist yet) */}
        {reportList.length === 0 ? (
          <div className="bg-zinc-900/70 backdrop-blur-md border border-zinc-800/90 rounded-2xl p-12 text-center shadow-2xl shadow-black/40 max-w-lg mx-auto">
            <div className="w-12 h-12 rounded-2xl bg-red-500/10 border border-red-500/25 text-red-400 flex items-center justify-center mx-auto mb-4">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
            </div>
            <h3 className="text-base font-bold text-white mb-1.5">
              No reports generated yet
            </h3>
            <p className="text-sm text-zinc-400 mb-6">
              Upload your resume PDF and paste a job description to generate your first interview report.
            </p>
            <button
              type="button"
              onClick={() => navigate('/')}
              className="px-5 py-2.5 text-sm font-semibold text-white bg-linear-to-r from-red-600 to-rose-500 hover:from-red-500 hover:to-rose-400 rounded-xl shadow-lg shadow-red-600/25 transition-all active:scale-95 cursor-pointer"
            >
              Generate First Report
            </button>
          </div>
        ) : (
          /* Reports Grid */
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {reportList.map((report) => {
              const score = report.matchScore ?? 0;

              return (
                <article
                  key={report._id}
                  className="bg-zinc-900/70 backdrop-blur-md border border-zinc-800/90 hover:border-zinc-700/80 rounded-2xl p-5 flex flex-col justify-between gap-5 shadow-2xl shadow-black/30 transition-all duration-200 hover:-translate-y-0.5"
                >
                  {/* Card Top: Title, Score Badge & Date */}
                  <div className="space-y-3">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="text-base font-bold text-white leading-snug line-clamp-2">
                        {report.title || 'Interview Report'}
                      </h3>
                      <span
                        className={`px-2.5 py-0.5 text-xs font-bold border rounded-full shrink-0 tabular-nums ${getScoreBadge(
                          score
                        )}`}
                      >
                        {score}%
                      </span>
                    </div>

                    {/* Score Progress Bar */}
                    <div className="w-full h-1.5 bg-zinc-800 rounded-full overflow-hidden">
                      <div
                        className={`h-full rounded-full bg-linear-to-r ${getScoreBar(
                          score
                        )}`}
                        style={{ width: `${Math.min(Math.max(score, 0), 100)}%` }}
                      />
                    </div>

                    {/* Created Date */}
                    {report.createdAt && (
                      <p className="text-xs text-zinc-500">
                        Generated on{' '}
                        {new Date(report.createdAt).toLocaleDateString('en-US', {
                          year: 'numeric',
                          month: 'short',
                          day: 'numeric',
                        })}
                      </p>
                    )}
                  </div>

                  {/* Card Footer: View & Delete Actions */}
                  <div className="flex items-center gap-2.5 pt-4 border-t border-zinc-800/80">
                    <button
                      type="button"
                      onClick={() => navigate(`/report/${report._id}`)}
                      className="flex-1 py-2.5 text-xs sm:text-sm font-semibold text-white bg-linear-to-r from-red-600 to-rose-500 hover:from-red-500 hover:to-rose-400 rounded-xl shadow-md shadow-red-600/20 transition-all active:scale-95 cursor-pointer"
                    >
                      View Report
                    </button>

                    <button
                      type="button"
                      onClick={() => handleDelete(report._id)}
                      className="px-3.5 py-2.5 text-xs sm:text-sm font-semibold text-red-400 hover:text-white bg-red-500/10 hover:bg-red-600 border border-red-500/30 hover:border-red-500 rounded-xl transition-all active:scale-95 cursor-pointer"
                      title="Delete report"
                    >
                      Delete
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </main>
    </div>
  );
};

export default MyReports;