import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const sampleReport = {
  jobTitle: 'Full-Stack MERN Developer',
  matchScore: 82,
  summary:
    'Your React, Node.js, and REST API projects align strongly with the role. Focusing on MongoDB indexing, TypeScript basics, and system design trade-offs will make your profile stand out.',
  skillGaps: [
    {
      skill: 'MongoDB Indexing & Aggregation',
      severity: 'High',
      advice: 'Practice compound indexes, explain() plans, and $lookup pipelines.',
    },
    {
      skill: 'TypeScript Fundamentals',
      severity: 'Medium',
      advice: 'Review interfaces, generics, and typing Express request/response objects.',
    },
    {
      skill: 'Docker & CI/CD Basics',
      severity: 'Low',
      advice: 'Know how to write a basic Dockerfile and docker-compose setup for MERN.',
    },
  ],
  technicalQuestions: [
    {
      question: 'How does JWT authentication with token blacklisting work in Express?',
      intention: 'Checks your understanding of stateless auth and secure logout handling.',
      answer:
        'When a user logs out, store the JWT in a blacklist (like Redis or MongoDB with a TTL index matching token expiry). In your auth middleware, verify the token signature first and then check if it exists in the blacklist before calling next().',
    },
    {
      question: 'Why should you avoid prop drilling in large React apps, and what are your options?',
      intention: 'Evaluates state management and component architecture knowledge.',
      answer:
        'Prop drilling makes code harder to maintain when many intermediate components pass down unused props. For simple shared state like auth, use React Context. For frequent updates or complex global state, use Zustand or Redux Toolkit.',
    },
  ],
  behavioralQuestions: [
    {
      question: 'Tell me about a time a feature broke right before submission and how you fixed it.',
      intention: 'Assesses debugging discipline, ownership, and calm under pressure.',
      answer:
        'Use the STAR method: describe the bug (e.g., 401 errors not showing in the UI), the root cause you found (catch block returning instead of throwing), the fix you applied, and the lesson learned.',
    },
    {
      question: 'How do you learn a new technology or concept without just copy-pasting code?',
      intention: 'Tests self-learning habits and long-term growth potential.',
      answer:
        'Explain your process: read/watch to understand the core concept, build it once with guidance, rebuild it from scratch without reference, and debug errors manually to lock in the logic.',
    },
  ],
  preparationPlan: [
    {
      day: 'Day 1',
      focus: 'Backend & MongoDB Deep Dive',
      tasks: [
        'Revise JWT lifecycle, httpOnly cookies, and CORS configuration.',
        'Practice MongoDB aggregation pipelines and indexing on a sample collection.',
      ],
    },
    {
      day: 'Day 2',
      focus: 'React & Core JavaScript',
      tasks: [
        'Review closures, async/await error handling, and event loop basics.',
        'Practice explaining useEffect cleanup and React Context re-renders.',
      ],
    },
    {
      day: 'Day 3',
      focus: 'Mock Interview & Behavioral Prep',
      tasks: [
        'Prepare 2 project walkthrough stories (architecture, challenges, impact).',
        'Do a timed 30-minute mock interview answering out loud.',
      ],
    },
  ],
};

const InterviewReport = ({ report = sampleReport }) => {
  
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('technical'); // 'technical' | 'behavioral' | 'roadmap'

  const score = report.matchScore ?? 0;
  const scoreColor =
    score >= 80
      ? 'text-emerald-400 border-emerald-500/30 bg-emerald-500/10'
      : score >= 60
      ? 'text-amber-400 border-amber-500/30 bg-amber-500/10'
      : 'text-rose-400 border-rose-500/30 bg-rose-500/10';

  const barColor =
    score >= 80
      ? 'from-emerald-500 to-cyan-400'
      : score >= 60
      ? 'from-amber-500 to-yellow-400'
      : 'from-rose-500 to-orange-400';

  const scoreLabel =
    score >= 80 ? 'Strong Match' : score >= 60 ? 'Good Match' : 'Needs Work';

  const getSeverityBadge = (severity) => {
    const level = severity?.toLowerCase();
    if (level === 'high') {
      return 'bg-rose-500/15 text-rose-300 border-rose-500/30';
    }
    if (level === 'medium') {
      return 'bg-amber-500/15 text-amber-300 border-amber-500/30';
    }
    return 'bg-cyan-500/15 text-cyan-300 border-cyan-500/30';
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 pb-14">
      {/* Top Navbar */}
      <header className="sticky top-0 z-10 bg-slate-900/85 backdrop-blur border-b border-slate-800">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => navigate('/')}
              className="px-3 py-1.5 text-sm font-medium text-slate-300 bg-slate-800 hover:bg-slate-700 border border-slate-700 rounded-lg transition cursor-pointer shrink-0"
            >
              ← Back
            </button>
            <div className="min-w-0">
              <p className="text-xs text-slate-400 truncate">Interview Report</p>
              <h1 className="text-sm sm:text-base font-bold text-white truncate">
                {report.jobTitle || 'Role Analysis'}
              </h1>
            </div>
          </div>

          <button
            type="button"
            onClick={() => navigate('/')}
            className="px-3.5 py-1.5 text-sm font-semibold text-white bg-indigo-600 hover:bg-indigo-500 rounded-lg transition cursor-pointer shrink-0"
          >
            + New Analysis
          </button>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 sm:px-6 pt-8 space-y-8">
        {/* Hero Score Card */}
        <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Match Score */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 flex flex-col justify-between shadow-xl">
            <div className="flex items-center justify-between mb-4">
              <span className="text-sm font-medium text-slate-400">
                Resume Match Score
              </span>
              <span
                className={`px-2.5 py-0.5 text-xs font-semibold border rounded-full ${scoreColor}`}
              >
                {scoreLabel}
              </span>
            </div>

            <div className="flex items-baseline gap-1 mb-4">
              <span className="text-5xl font-extrabold text-white tracking-tight">
                {score}
              </span>
              <span className="text-2xl font-bold text-slate-500">%</span>
            </div>

            <div className="w-full h-2.5 bg-slate-800 rounded-full overflow-hidden mb-5">
              <div
                className={`h-full rounded-full bg-linear-to-r ${barColor} transition-all duration-500`}
                style={{ width: `${Math.min(Math.max(score, 0), 100)}%` }}
              />
            </div>

            <div className="grid grid-cols-3 gap-2 pt-4 border-t border-slate-800 text-center">
              <div>
                <p className="text-lg font-bold text-white">
                  {report.technicalQuestions?.length || 0}
                </p>
                <p className="text-[11px] text-slate-400">Tech Qs</p>
              </div>
              <div>
                <p className="text-lg font-bold text-white">
                  {report.behavioralQuestions?.length || 0}
                </p>
                <p className="text-[11px] text-slate-400">Behavior Qs</p>
              </div>
              <div>
                <p className="text-lg font-bold text-rose-400">
                  {report.skillGaps?.length || 0}
                </p>
                <p className="text-[11px] text-slate-400">Weaknesses</p>
              </div>
            </div>
          </div>

          {/* Summary + Weaknesses */}
          <div className="lg:col-span-2 bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl flex flex-col justify-between gap-6">
            <div>
              <h2 className="text-base font-bold text-white mb-2">
                AI Executive Summary
              </h2>
              <p className="text-sm text-slate-300 leading-relaxed">
                {report.summary}
              </p>
            </div>

            <div>
              <h3 className="text-sm font-bold text-white mb-3 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-rose-400" />
                Areas to Improve (Weaknesses &amp; Skill Gaps)
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {report.skillGaps?.map((gap, index) => (
                  <div
                    key={index}
                    className="bg-slate-950/70 border border-slate-800 rounded-xl p-3.5 flex flex-col justify-between gap-2"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <p className="text-sm font-semibold text-slate-100 leading-snug">
                        {gap.skill}
                      </p>
                      <span
                        className={`px-2 py-0.5 text-[10px] font-semibold border rounded-full shrink-0 ${getSeverityBadge(
                          gap.severity
                        )}`}
                      >
                        {gap.severity}
                      </span>
                    </div>
                    <p className="text-xs text-slate-400 leading-relaxed">
                      {gap.advice}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Tabs Navigation */}
        <section>
          <div className="flex flex-wrap items-center gap-2 border-b border-slate-800 pb-3 mb-6">
            <button
              type="button"
              onClick={() => setActiveTab('technical')}
              className={`px-4 py-2 text-sm font-semibold rounded-xl transition cursor-pointer ${
                activeTab === 'technical'
                  ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-900/40'
                  : 'bg-slate-900 text-slate-400 hover:text-slate-200 border border-slate-800'
              }`}
            >
              Technical Questions ({report.technicalQuestions?.length || 0})
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('behavioral')}
              className={`px-4 py-2 text-sm font-semibold rounded-xl transition cursor-pointer ${
                activeTab === 'behavioral'
                  ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-900/40'
                  : 'bg-slate-900 text-slate-400 hover:text-slate-200 border border-slate-800'
              }`}
            >
              Behavioral Questions ({report.behavioralQuestions?.length || 0})
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('roadmap')}
              className={`px-4 py-2 text-sm font-semibold rounded-xl transition cursor-pointer ${
                activeTab === 'roadmap'
                  ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-900/40'
                  : 'bg-slate-900 text-slate-400 hover:text-slate-200 border border-slate-800'
              }`}
            >
              Preparation Roadmap ({report.preparationPlan?.length || 0} Days)
            </button>
          </div>

          {/* Tab 1: Technical Questions */}
          {activeTab === 'technical' && (
            <div className="space-y-4">
              {report.technicalQuestions?.map((item, idx) => (
                <article
                  key={idx}
                  className="bg-slate-900 border border-slate-800 rounded-2xl p-5 sm:p-6 space-y-3"
                >
                  <div className="flex items-start gap-3">
                    <span className="w-7 h-7 rounded-lg bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                      {idx + 1}
                    </span>
                    <h3 className="text-base font-semibold text-white leading-snug">
                      {item.question}
                    </h3>
                  </div>

                  {item.intention && (
                    <div className="ml-10 text-xs text-cyan-300 bg-cyan-500/10 border border-cyan-500/20 rounded-lg px-3 py-2">
                      <strong>What interviewer checks:</strong> {item.intention}
                    </div>
                  )}

                  <div className="ml-10 text-sm text-slate-300 leading-relaxed bg-slate-950/60 border border-slate-800 rounded-xl p-4">
                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1.5">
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
              {report.behavioralQuestions?.map((item, idx) => (
                <article
                  key={idx}
                  className="bg-slate-900 border border-slate-800 rounded-2xl p-5 sm:p-6 space-y-3"
                >
                  <div className="flex items-start gap-3">
                    <span className="w-7 h-7 rounded-lg bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                      {idx + 1}
                    </span>
                    <h3 className="text-base font-semibold text-white leading-snug">
                      {item.question}
                    </h3>
                  </div>

                  {item.intention && (
                    <div className="ml-10 text-xs text-emerald-300 bg-emerald-500/10 border border-emerald-500/20 rounded-lg px-3 py-2">
                      <strong>What interviewer checks:</strong> {item.intention}
                    </div>
                  )}

                  <div className="ml-10 text-sm text-slate-300 leading-relaxed bg-slate-950/60 border border-slate-800 rounded-xl p-4">
                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1.5">
                      How to Answer (STAR Approach)
                    </p>
                    {item.answer}
                  </div>
                </article>
              ))}
            </div>
          )}

          {/* Tab 3: Preparation Roadmap */}
          {activeTab === 'roadmap' && (
            <div className="relative space-y-5 pl-6 border-l border-slate-800 ml-2">
              {report.preparationPlan?.map((step, idx) => (
                <div key={idx} className="relative">
                  <span className="absolute -left-[31px] top-5 w-3.5 h-3.5 rounded-full bg-indigo-500 ring-4 ring-slate-950" />
                  <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 sm:p-6">
                    <div className="flex flex-wrap items-center gap-2.5 mb-3">
                      <span className="px-2.5 py-0.5 text-xs font-bold rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
                        {step.day}
                      </span>
                      <h3 className="text-base font-bold text-white">
                        {step.focus}
                      </h3>
                    </div>

                    <ul className="space-y-2">
                      {step.tasks?.map((task, tIdx) => (
                        <li
                          key={tIdx}
                          className="flex items-start gap-2.5 text-sm text-slate-300"
                        >
                          <span className="text-cyan-400 font-bold mt-0.5">
                            ✓
                          </span>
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