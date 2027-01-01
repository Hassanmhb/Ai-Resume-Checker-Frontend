import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useInterviewRep } from '../interview/hook/interviewCustomHook';

const InterviewReport = () => {
  // Read interviewId from the URL (e.g., /report/6771...)
  const { interviewId } = useParams();
  const navigate = useNavigate();

  // Controls which tab is active: 'technical' | 'behavioral' | 'roadmap'
  const [activeTab, setActiveTab] = useState('technical');

  // Get report data, loading state, and fetch function from custom hook
  const { report, loading, generateReportinterviewById } = useInterviewRep();

  // Fetch the report when the page opens or interviewId changes
  useEffect(() => {
    if (interviewId) {
      generateReportinterviewById(interviewId);
    }
  }, [interviewId]);

  // 1. Loading Screen (matches Home.jsx dark red theme)
  if (loading) {
    return (
      <div className="min-h-screen bg-[#09090b] text-zinc-200 flex flex-col items-center justify-center gap-3 px-4">
        <div className="w-9 h-9 rounded-full border-2 border-zinc-800 border-t-red-500 animate-spin" />
        <p className="text-sm font-medium text-zinc-400">
          Loading your interview report...
        </p>
      </div>
    );
  }

  // 2. Empty / Not Found Screen
  if (!report) {
    return (
      <div className="min-h-screen bg-[#09090b] text-zinc-200 flex flex-col items-center justify-center gap-4 px-4 text-center">
        <div className="w-12 h-12 rounded-2xl bg-red-500/10 border border-red-500/25 text-red-400 flex items-center justify-center">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z" />
          </svg>
        </div>
        <p className="text-base font-semibold text-red-400">Report not found.</p>
        <button
          type="button"
          onClick={() => navigate('/my-reports')}
          className="px-4 py-2 text-sm font-semibold text-white bg-zinc-900 hover:bg-zinc-800 border border-zinc-700 rounded-xl transition cursor-pointer"
        >
          ← Back to My Reports
        </button>
      </div>
    );
  }

  // Safe defaults from backend schema so .map() never crashes
  const score = report.matchScore || 0;
  const skillGaps = report.skillGapReports || [];
  const techQuestions = report.technicalQuestions || [];
  const behavioralQuestions = report.behavioralQuestions || [];
  const prepPlans = report.preparationPlans || [];

  // Dynamic badge and progress bar colors based on match score
  const scoreLabel =
    score >= 80 ? 'Strong Match' : score >= 60 ? 'Good Match' : 'Needs Work';

  const scoreBadge =
    score >= 80
      ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/25'
      : score >= 60
      ? 'bg-amber-500/10 text-amber-400 border-amber-500/25'
      : 'bg-red-500/10 text-red-400 border-red-500/25';

  const scoreBar =
    score >= 80
      ? 'from-emerald-500 to-teal-400'
      : score >= 60
      ? 'from-amber-500 to-yellow-400'
      : 'from-red-600 to-rose-400';

  // Helper function for skill gap severity badge styling
  const getSeverityBadge = (severity) => {
    const level = severity?.toLowerCase();
    if (level === 'high') {
      return 'bg-red-500/15 text-red-300 border-red-500/30';
    }
    if (level === 'medium') {
      return 'bg-amber-500/15 text-amber-300 border-amber-500/30';
    }
    return 'bg-zinc-800 text-zinc-300 border-zinc-700';
  };

  return (
    <div className="min-h-screen bg-[#09090b] text-zinc-100 relative overflow-x-hidden pb-16 selection:bg-red-500/30 selection:text-red-100">
      {/* Same Ambient Red Glow & Grid Background as Home.jsx */}
      <div className="pointer-events-none fixed inset-x-0 top-0 h-[440px] bg-[radial-gradient(ellipse_60%_50%_at_50%_-10%,rgba(239,68,68,0.18),transparent)]" />
      <div className="pointer-events-none fixed inset-0 bg-[linear-gradient(to_right,#27272a1a_1px,transparent_1px),linear-gradient(to_bottom,#27272a1a_1px,transparent_1px)] bg-[size:40px_40px]" />

      {/* Top Navigation Bar (Matches Home.jsx) */}
      <header className="sticky top-0 z-30 bg-[#09090b]/85 backdrop-blur-xl border-b border-zinc-800/80 shadow-lg shadow-black/20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
          {/* Left: Back Button + Brand & Title */}
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => navigate('/my-reports')}
              className="flex items-center gap-1.5 px-3 py-2 text-xs sm:text-sm font-semibold text-zinc-200 bg-zinc-900 hover:bg-zinc-800 border border-zinc-700/80 hover:border-zinc-600 rounded-xl transition-all duration-200 active:scale-95 cursor-pointer shrink-0"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
              </svg>
              <span>Back</span>
            </button>

            <div className="min-w-0">
              <p className="text-[10px] uppercase tracking-wider text-red-400 font-semibold">
                Interview Report
              </p>
              <h1 className="text-sm sm:text-base font-bold text-white truncate">
                {report.title || 'Role Analysis'}
              </h1>
            </div>
          </div>

          {/* Right: New Analysis Button */}
          <button
            type="button"
            onClick={() => navigate('/')}
            className="flex items-center gap-1.5 px-3.5 sm:px-4 py-2 text-xs sm:text-sm font-semibold text-white bg-linear-to-r from-red-600 to-rose-500 hover:from-red-500 hover:to-rose-400 rounded-xl shadow-lg shadow-red-600/25 transition-all duration-200 active:scale-95 cursor-pointer shrink-0"
          >
            <span>+ New Analysis</span>
          </button>
        </div>
      </header>

      <main className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 pt-8 sm:pt-10 space-y-8">
        {/* Hero Overview Grid: Match Score + Skill Gaps */}
        <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Match Score Card */}
          <div className="bg-zinc-900/70 backdrop-blur-md border border-zinc-800/90 rounded-2xl p-6 flex flex-col justify-between shadow-2xl shadow-black/40 transition-colors hover:border-zinc-700/80">
            <div className="flex items-center justify-between mb-4">
              <span className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
                Resume Match Score
              </span>
              <span className={`px-2.5 py-0.5 text-[11px] font-semibold border rounded-full ${scoreBadge}`}>
                {scoreLabel}
              </span>
            </div>

            {/* Big Score Number */}
            <div className="flex items-baseline gap-1 mb-4">
              <span className="text-5xl font-extrabold text-white tracking-tight tabular-nums">
                {score}
              </span>
              <span className="text-2xl font-bold text-zinc-500">%</span>
            </div>

            {/* Progress Bar */}
            <div className="w-full h-2.5 bg-zinc-800 rounded-full overflow-hidden mb-6">
              <div
                className={`h-full rounded-full bg-linear-to-r ${scoreBar} transition-all duration-700 ease-out`}
                style={{ width: `${Math.min(Math.max(score, 0), 100)}%` }}
              />
            </div>

            {/* Quick Counts Row */}
            <div className="grid grid-cols-3 gap-2 pt-4 border-t border-zinc-800/80 text-center">
              <div>
                <p className="text-lg font-bold text-white tabular-nums">{techQuestions.length}</p>
                <p className="text-[11px] text-zinc-500">Tech Qs</p>
              </div>
              <div>
                <p className="text-lg font-bold text-white tabular-nums">{behavioralQuestions.length}</p>
                <p className="text-[11px] text-zinc-500">Behavior Qs</p>
              </div>
              <div>
                <p className="text-lg font-bold text-red-400 tabular-nums">{skillGaps.length}</p>
                <p className="text-[11px] text-zinc-500">Skill Gaps</p>
              </div>
            </div>
          </div>

          {/* Skill Gaps Card */}
          <div className="lg:col-span-2 bg-zinc-900/70 backdrop-blur-md border border-zinc-800/90 rounded-2xl p-6 shadow-2xl shadow-black/40 flex flex-col justify-between gap-6 transition-colors hover:border-zinc-700/80">
            <div>
              <h2 className="text-base font-bold text-white flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-red-500 shadow-[0_0_8px_rgba(239,68,68,0.8)]" />
                Areas to Improve (Skill Gaps)
              </h2>
              <p className="text-xs sm:text-sm text-zinc-400 mt-1.5 leading-relaxed">
                Prioritize these missing skills to strengthen your resume match score and interview readiness.
              </p>
            </div>

            {/* Skill Gap Cards */}
            {skillGaps.length === 0 ? (
              <p className="text-sm text-zinc-500">No major skill gaps detected.</p>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {skillGaps.map((gap, index) => (
                  <div
                    key={index}
                    className="bg-zinc-950/90 border border-zinc-800 hover:border-zinc-700 rounded-xl p-3.5 flex items-start justify-between gap-2 transition-colors"
                  >
                    <p className="text-sm font-medium text-zinc-100 leading-snug">
                      {gap.skill}
                    </p>
                    <span
                      className={`px-2 py-0.5 text-[10px] font-semibold border rounded-full shrink-0 capitalize ${getSeverityBadge(
                        gap.severity
                      )}`}
                    >
                      {gap.severity}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* Tabs Navigation & Content */}
        <section>
          {/* Tab Switcher Buttons */}
          <div className="flex flex-wrap items-center gap-2 border-b border-zinc-800/90 pb-3 mb-6">
            <button
              type="button"
              onClick={() => setActiveTab('technical')}
              className={`px-4 py-2 text-xs sm:text-sm font-semibold rounded-xl transition-all duration-200 cursor-pointer ${
                activeTab === 'technical'
                  ? 'bg-linear-to-r from-red-600 to-rose-500 text-white shadow-lg shadow-red-600/25'
                  : 'bg-zinc-900 text-zinc-400 hover:text-white border border-zinc-800'
              }`}
            >
              Technical Questions ({techQuestions.length})
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('behavioral')}
              className={`px-4 py-2 text-xs sm:text-sm font-semibold rounded-xl transition-all duration-200 cursor-pointer ${
                activeTab === 'behavioral'
                  ? 'bg-linear-to-r from-red-600 to-rose-500 text-white shadow-lg shadow-red-600/25'
                  : 'bg-zinc-900 text-zinc-400 hover:text-white border border-zinc-800'
              }`}
            >
              Behavioral Questions ({behavioralQuestions.length})
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('roadmap')}
              className={`px-4 py-2 text-xs sm:text-sm font-semibold rounded-xl transition-all duration-200 cursor-pointer ${
                activeTab === 'roadmap'
                  ? 'bg-linear-to-r from-red-600 to-rose-500 text-white shadow-lg shadow-red-600/25'
                  : 'bg-zinc-900 text-zinc-400 hover:text-white border border-zinc-800'
              }`}
            >
              Preparation Plan ({prepPlans.length} Days)
            </button>
          </div>

          {/* Tab 1: Technical Questions */}
          {activeTab === 'technical' && (
            <div className="space-y-4">
              {techQuestions.map((item, idx) => (
                <article
                  key={idx}
                  className="bg-zinc-900/70 backdrop-blur-md border border-zinc-800/90 hover:border-zinc-700/80 rounded-2xl p-5 sm:p-6 space-y-3 transition-colors"
                >
                  <div className="flex items-start gap-3">
                    <span className="w-7 h-7 rounded-lg bg-red-500/15 text-red-400 border border-red-500/25 text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                      {idx + 1}
                    </span>
                    <h3 className="text-sm sm:text-base font-semibold text-white leading-snug">
                      {item.question}
                    </h3>
                  </div>

                  {/* Interviewer Intention Callout */}
                  {item.intention && (
                    <div className="sm:ml-10 text-xs text-amber-300 bg-amber-500/10 border border-amber-500/20 rounded-lg px-3.5 py-2 leading-relaxed">
                      <strong className="font-semibold">What interviewer checks:</strong>{' '}
                      {item.intention}
                    </div>
                  )}

                  {/* Suggested Answer Box */}
                  <div className="sm:ml-10 text-sm text-zinc-300 leading-relaxed bg-zinc-950/90 border border-zinc-800 rounded-xl p-4">
                    <p className="text-[10px] font-semibold uppercase tracking-wider text-zinc-500 mb-1.5">
                      Suggested Answer
                    </p>
                    {item.answer}
                  </div>
                </article>
              ))}
            </div>
          )}

          {/* Tab 2: Behavioral Questions */}
          {activeTab === 'behavioral' && (
            <div className="space-y-4">
              {behavioralQuestions.map((item, idx) => (
                <article
                  key={idx}
                  className="bg-zinc-900/70 backdrop-blur-md border border-zinc-800/90 hover:border-zinc-700/80 rounded-2xl p-5 sm:p-6 space-y-3 transition-colors"
                >
                  <div className="flex items-start gap-3">
                    <span className="w-7 h-7 rounded-lg bg-emerald-500/15 text-emerald-400 border border-emerald-500/25 text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                      {idx + 1}
                    </span>
                    <h3 className="text-sm sm:text-base font-semibold text-white leading-snug">
                      {item.question}
                    </h3>
                  </div>

                  {/* Interviewer Intention Callout */}
                  {item.intention && (
                    <div className="sm:ml-10 text-xs text-emerald-300 bg-emerald-500/10 border border-emerald-500/20 rounded-lg px-3.5 py-2 leading-relaxed">
                      <strong className="font-semibold">What interviewer checks:</strong>{' '}
                      {item.intention}
                    </div>
                  )}

                  {/* Suggested Answer Box */}
                  <div className="sm:ml-10 text-sm text-zinc-300 leading-relaxed bg-zinc-950/90 border border-zinc-800 rounded-xl p-4">
                    <p className="text-[10px] font-semibold uppercase tracking-wider text-zinc-500 mb-1.5">
                      How to Answer (STAR Approach)
                    </p>
                    {item.answer}
                  </div>
                </article>
              ))}
            </div>
          )}

          {/* Tab 3: Preparation Plan Timeline */}
          {activeTab === 'roadmap' && (
            <div className="relative space-y-5 pl-6 border-l border-zinc-800 ml-2">
              {prepPlans.map((step, idx) => (
                <div key={idx} className="relative">
                  {/* Timeline Dot */}
                  <span className="absolute -left-[31px] top-5 w-3.5 h-3.5 rounded-full bg-red-500 ring-4 ring-[#09090b]" />

                  <div className="bg-zinc-900/70 backdrop-blur-md border border-zinc-800/90 hover:border-zinc-700/80 rounded-2xl p-5 sm:p-6 transition-colors">
                    <div className="flex flex-wrap items-center gap-2.5 mb-3">
                      <span className="px-2.5 py-0.5 text-xs font-bold rounded-full bg-red-500/15 text-red-400 border border-red-500/25">
                        Day {step.day}
                      </span>
                      <h3 className="text-sm sm:text-base font-bold text-white">
                        {step.focus}
                      </h3>
                    </div>

                    <ul className="space-y-2">
                      {(step.tasks || []).map((task, tIdx) => (
                        <li
                          key={tIdx}
                          className="flex items-start gap-2.5 text-sm text-zinc-300 leading-relaxed"
                        >
                          <span className="text-red-400 font-bold mt-0.5">✓</span>
                          <span>{task}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      </main>
    </div>
  );
};

export default InterviewReport;