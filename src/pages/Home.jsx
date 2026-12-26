import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/AuthHook';

const Home = () => {
  const { user, handlerLogout } = useAuth();
  const navigate = useNavigate();

  const [jobDescription, setJobDescription] = useState('');
  const [selfDescription, setSelfDescription] = useState('');
  const [resumeFile, setResumeFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!resumeFile) {
      setError('Please upload your resume PDF.');
      return;
    }

    setLoading(true);
    try {
      const formData = new FormData();
      formData.append('resume', resumeFile);
      formData.append('jobDescription', jobDescription.trim());
      formData.append('selfDescription', selfDescription.trim());

      // TODO: Yahan apni API call lagayein
      // const data = await generateInterviewReportController(formData);
      // navigate(`/report/${data.interviewReport._id}`);

      console.log('Ready to send:', resumeFile.name);
    } catch (err) {
      setError(err?.response?.data?.message || 'Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = async () => {
    await handlerLogout();
    navigate('/login');
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 relative overflow-x-hidden selection:bg-indigo-500/30">
      {/* Unique Background: Subtle Grid + Ambient Glow */}
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,#1e293b26_1px,transparent_1px),linear-gradient(to_bottom,#1e293b26_1px,transparent_1px)] bg-[size:32px_32px]" />
      <div className="pointer-events-none absolute top-[-140px] left-1/2 -translate-x-1/2 w-[780px] h-[360px] bg-linear-to-r from-indigo-600/25 via-cyan-500/15 to-indigo-600/20 blur-3xl rounded-full" />

      {/* Navbar */}
      <header className="sticky top-0 z-20 bg-slate-950/75 backdrop-blur-xl border-b border-slate-800/80">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-linear-to-tr from-indigo-500 to-cyan-400 text-white flex items-center justify-center shadow-lg shadow-indigo-500/25">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
            </div>
            <div>
              <span className="text-lg font-bold tracking-tight text-white">
                ResumeAI<span className="text-cyan-400">.</span>
              </span>
              <span className="hidden sm:inline-block ml-2 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-cyan-300 bg-cyan-500/10 border border-cyan-500/20 rounded-md">
                Studio
              </span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {user?.username && (
              <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-900/90 border border-slate-800 text-xs text-slate-300">
                <span className="w-2 h-2 rounded-full bg-emerald-400" />
                <span>
                  Hi, <strong className="text-white">{user.username}</strong>
                </span>
              </div>
            )}
            <button
              type="button"
              onClick={handleLogout}
              className="px-4 py-1.5 text-sm font-medium text-slate-200 bg-slate-900 hover:bg-slate-800 border border-slate-700/80 hover:border-slate-600 rounded-xl transition cursor-pointer"
            >
              Logout
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 py-10 sm:py-14">
        {/* Hero Heading */}
        <div className="text-center max-w-2xl mx-auto mb-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 mb-4 text-xs font-medium text-cyan-300 bg-indigo-500/10 border border-indigo-400/25 rounded-full">
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
            AI Resume Builder &amp; Interview Studio
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold text-white tracking-tight leading-tight">
            Build Your Personalized{' '}
            <span className="bg-linear-to-r from-indigo-400 via-cyan-300 to-indigo-400 bg-clip-text text-transparent">
              Interview Plan
            </span>
          </h1>
          <p className="text-sm sm:text-base text-slate-400 mt-3 leading-relaxed">
            Paste the job details, upload your CV, and get tailored technical &amp; behavioral questions in seconds.
          </p>
        </div>

        {/* Inline Error */}
        {error && (
          <div className="max-w-5xl mx-auto mb-6 flex items-center gap-2.5 p-3.5 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-300 text-sm">
            <svg className="w-4 h-4 shrink-0" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z" />
            </svg>
            <span>{error}</span>
          </div>
        )}

        {/* Studio Form Layout */}
        <form
          onSubmit={handleSubmit}
          className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-6 items-start"
        >
          {/* Left Panel: Job & Profile Inputs */}
          <div className="lg:col-span-7 bg-slate-900/80 backdrop-blur-md rounded-2xl border border-slate-800/90 shadow-2xl shadow-black/40 overflow-hidden">
            {/* Panel Header */}
            <div className="px-6 py-4 bg-slate-900 border-b border-slate-800/80 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <span className="w-7 h-7 rounded-lg bg-indigo-500/15 border border-indigo-400/25 text-indigo-300 flex items-center justify-center text-xs font-bold">
                  01
                </span>
                <div>
                  <h2 className="text-sm font-semibold text-white">Target Role Details</h2>
                  <p className="text-[11px] text-slate-400">Help AI understand the exact job requirements</p>
                </div>
              </div>
              <span className="hidden sm:inline-flex text-[11px] px-2.5 py-1 rounded-full bg-slate-950 border border-slate-800 text-slate-400">
                Editor
              </span>
            </div>

            <div className="p-6 space-y-5">
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label htmlFor="job-description" className="block text-sm font-semibold text-slate-200">
                    Job Description <span className="text-rose-400">*</span>
                  </label>
                  <span className="text-[11px] text-slate-500">{jobDescription.length} chars</span>
                </div>
                <textarea
                  id="job-description"
                  name="jobDescription"
                  rows={7}
                  value={jobDescription}
                  onChange={(e) => setJobDescription(e.target.value)}
                  placeholder="Paste the job role, required skills, and responsibilities..."
                  required
                  className="w-full px-4 py-3 text-sm bg-slate-950/80 border border-slate-700/80 rounded-xl text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/70 focus:border-indigo-500/70 transition resize-y"
                />
              </div>

              <div>
                <label htmlFor="self-description" className="block text-sm font-semibold text-slate-200 mb-1.5">
                  Self Description <span className="text-slate-500 font-normal">(Optional)</span>
                </label>
                <textarea
                  id="self-description"
                  name="selfDescription"
                  rows={4}
                  value={selfDescription}
                  onChange={(e) => setSelfDescription(e.target.value)}
                  placeholder="Briefly share your strengths, projects, or focus areas..."
                  className="w-full px-4 py-3 text-sm bg-slate-950/80 border border-slate-700/80 rounded-xl text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/70 focus:border-indigo-500/70 transition resize-y"
                />
              </div>
            </div>
          </div>

          {/* Right Panel: Resume Upload & Generate Action */}
          <div className="lg:col-span-5 bg-slate-900/80 backdrop-blur-md rounded-2xl border border-slate-800/90 shadow-2xl shadow-black/40 overflow-hidden">
            {/* Panel Header */}
            <div className="px-6 py-4 bg-slate-900 border-b border-slate-800/80 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <span className="w-7 h-7 rounded-lg bg-cyan-500/15 border border-cyan-400/25 text-cyan-300 flex items-center justify-center text-xs font-bold">
                  02
                </span>
                <div>
                  <h2 className="text-sm font-semibold text-white">Resume Upload</h2>
                  <p className="text-[11px] text-slate-400">PDF document for AI parsing</p>
                </div>
              </div>
              <span className="text-[11px] px-2.5 py-1 rounded-full bg-slate-950 border border-slate-800 text-cyan-300">
                .PDF
              </span>
            </div>

            <div className="p-6 space-y-5">
              <div>
                <label htmlFor="resume-upload" className="block text-sm font-semibold text-slate-200 mb-2">
                  Upload Resume (PDF) <span className="text-rose-400">*</span>
                </label>

                <label
                  htmlFor="resume-upload"
                  className={`flex flex-col items-center justify-center w-full border-2 border-dashed rounded-xl px-4 py-9 cursor-pointer transition text-center ${
                    resumeFile
                      ? 'border-emerald-500/50 bg-emerald-500/5 hover:bg-emerald-500/10'
                      : 'border-slate-700/90 hover:border-indigo-500 bg-slate-950/70 hover:bg-indigo-500/5'
                  }`}
                >
                  <div
                    className={`w-12 h-12 rounded-2xl flex items-center justify-center mb-3 transition ${
                      resumeFile
                        ? 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/25'
                        : 'bg-indigo-500/15 text-indigo-400 border border-indigo-400/25'
                    }`}
                  >
                    {resumeFile ? (
                      <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                      </svg>
                    ) : (
                      <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
                      </svg>
                    )}
                  </div>

                  {resumeFile ? (
                    <div className="w-full px-2">
                      <p className="text-sm font-semibold text-emerald-300 truncate">
                        {resumeFile.name}
                      </p>
                      <p className="text-xs text-slate-400 mt-1">
                        {(resumeFile.size / 1024).toFixed(1)} KB • Click to change
                      </p>
                    </div>
                  ) : (
                    <div>
                      <p className="text-sm font-medium text-slate-200">
                        Click to select PDF
                      </p>
                      <p className="text-xs text-slate-500 mt-1">
                        Only .pdf files supported
                      </p>
                    </div>
                  )}

                  <input
                    id="resume-upload"
                    name="resume"
                    type="file"
                    accept="application/pdf,.pdf"
                    onChange={(e) => {
                      setResumeFile(e.target.files?.[0] || null);
                      setError('');
                    }}
                    className="hidden"
                  />
                </label>

                {resumeFile && (
                  <button
                    type="button"
                    onClick={() => setResumeFile(null)}
                    className="mt-2.5 text-xs font-medium text-rose-400 hover:text-rose-300 hover:underline cursor-pointer"
                  >
                    Remove file
                  </button>
                )}
              </div>

              {/* Clean Feature Strip */}
              <div className="grid grid-cols-2 gap-2.5 pt-1">
                <div className="p-3 rounded-xl bg-slate-950/70 border border-slate-800/80">
                  <p className="text-xs font-semibold text-slate-200">Skill Gap Check</p>
                  <p className="text-[11px] text-slate-500 mt-0.5">Missing skills list</p>
                </div>
                <div className="p-3 rounded-xl bg-slate-950/70 border border-slate-800/80">
                  <p className="text-xs font-semibold text-slate-200">Custom Q&amp;A</p>
                  <p className="text-[11px] text-slate-500 mt-0.5">Tech &amp; behavioral</p>
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-linear-to-r from-indigo-600 to-cyan-600 hover:from-indigo-500 hover:to-cyan-500 text-white font-semibold py-3.5 rounded-xl shadow-lg shadow-indigo-900/40 transition cursor-pointer flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
              >
                {loading ? (
                  <>
                    <svg className="animate-spin h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    <span>Generating...</span>
                  </>
                ) : (
                  <>
                    <span>Generate Interview Report</span>
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                    </svg>
                  </>
                )}
              </button>

              <p className="text-[11px] text-center text-slate-500">
                Your resume is analyzed securely and never shared.
              </p>
            </div>
          </div>
        </form>
      </main>
    </div>
  );
};

export default Home;