import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/AuthHook';
import { useInterviewRep } from '../interview/hook/interviewCustomHook';

// Loading steps shown on the button and progress bar
const LOADING_STEPS = [
  { text: 'Reading your resume PDF...', progress: 30 },
  { text: 'Analyzing job requirements...', progress: 65 },
  { text: 'Generating questions & roadmap...', progress: 92 },
];

const Home = () => {
  // Get logged-in user and logout handler
  const { user, handlerLogout } = useAuth();

  // Get report generator function and loading state from custom hook
  const { generateReportinterview, loading } = useInterviewRep();

  const navigate = useNavigate();

  // Form input states
  const [jobDescription, setJobDescription] = useState('');
  const [selfDescription, setSelfDescription] = useState('');
  const [resumeFile, setResumeFile] = useState(null);
  const [isDragging, setIsDragging] = useState(false);
  const [error, setError] = useState('');

  // Tracks current loading step index (0, 1, or 2)
  const [loadingStep, setLoadingStep] = useState(0);

  // Advance loading message every 3 seconds while report is generating
  useEffect(() => {
    if (!loading) {
      setLoadingStep(0);
      return;
    }

    const timer = setInterval(() => {
      setLoadingStep((prev) =>
        prev < LOADING_STEPS.length - 1 ? prev + 1 : prev
      );
    }, 3000);

    return () => clearInterval(timer);
  }, [loading]);

  // Validate and store the uploaded PDF file
  const handleFileChange = (file) => {
    if (!file) return;

    const isPdf =
      file.type === 'application/pdf' || file.name.toLowerCase().endsWith('.pdf');

    if (!isPdf) {
      setError('Please upload a valid PDF file (.pdf).');
      return;
    }

    setResumeFile(file);
    setError('');
  };

  // Submit form and create interview report
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!jobDescription.trim()) {
      setError('Please paste the job description.');
      return;
    }

    if (!resumeFile) {
      setError('Please upload your resume PDF.');
      return;
    }

    try {
      const data = await generateReportinterview({
        jobDescription: jobDescription.trim(),
        selfDescription: selfDescription.trim(),
        resumeFile,
      });

      if (data?._id) {
        navigate(`/report/${data._id}`);
      } else {
        setError('Report generated, but ID was missing. Please try again.');
      }
    } catch (err) {
      setError(
        err?.response?.data?.message ||
          err?.message ||
          'Something went wrong. Please try again.'
      );
    }
  };

  // Log out user and redirect to login page
  const handleLogout = async () => {
    await handlerLogout();
    navigate('/login');
  };

  const isJobReady = jobDescription.trim().length > 0;
  const isReady = isJobReady && Boolean(resumeFile);
  const currentStep = LOADING_STEPS[loadingStep];

  return (
    <div className="min-h-screen bg-[#09090b] text-zinc-100 relative overflow-x-hidden selection:bg-red-500/30 selection:text-red-100">
      {/* Bold Red-Crimson Ambient Spotlight Glow */}
      <div className="pointer-events-none fixed inset-x-0 top-0 h-[440px] bg-[radial-gradient(ellipse_60%_50%_at_50%_-10%,rgba(239,68,68,0.18),transparent)]" />
      <div className="pointer-events-none fixed inset-0 bg-[linear-gradient(to_right,#27272a1a_1px,transparent_1px),linear-gradient(to_bottom,#27272a1a_1px,transparent_1px)] bg-[size:40px_40px]" />

      {/* Top Navigation Bar */}
      <header className="sticky top-0 z-30 bg-[#09090b]/85 backdrop-blur-xl border-b border-zinc-800/80 shadow-lg shadow-black/20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
          {/* Brand Logo */}
          <button
            type="button"
            onClick={() => navigate('/')}
            className="flex items-center gap-2.5 cursor-pointer group"
          >
            <div className="w-9 h-9 rounded-xl bg-linear-to-tr from-red-600 to-rose-500 text-white flex items-center justify-center shadow-lg shadow-red-600/30 transition-transform duration-200 group-hover:scale-105">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.3" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-base sm:text-lg font-bold tracking-tight text-white">
                Resume<span className="text-red-500">AI</span>
              </span>
              <span className="hidden md:inline-block px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-red-400 bg-red-500/10 border border-red-500/20 rounded-md">
                Pro
              </span>
            </div>
          </button>

          {/* Right Navbar Actions */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Logged-in User Badge */}
            {user?.username && (
              <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-xl bg-zinc-900/90 border border-zinc-800 text-xs">
                <span className="w-2 h-2 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.7)]" />
                <span className="truncate max-w-[120px] text-zinc-200 font-medium">
                  {user.username}
                </span>
              </div>
            )}

            {/* My Reports Button */}
            <button
              type="button"
              onClick={() => navigate('/my-reports')}
              className="flex items-center gap-1.5 px-3 sm:px-4 py-2 text-xs sm:text-sm font-semibold text-white bg-zinc-900 hover:bg-zinc-800 border border-zinc-700/80 hover:border-zinc-600 rounded-xl transition-all duration-200 active:scale-95 cursor-pointer shadow-sm"
            >
              <svg className="w-4 h-4 text-zinc-300" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-6l-2-2H5a2 2 0 00-2 2z" />
              </svg>
              <span>My Reports</span>
            </button>

            {/* Professional Red Logout Button */}
            <button
              type="button"
              onClick={handleLogout}
              className="flex items-center gap-1.5 px-3 sm:px-4 py-2 text-xs sm:text-sm font-semibold text-red-400 hover:text-white bg-red-500/10 hover:bg-red-600 border border-red-500/30 hover:border-red-500 rounded-xl transition-all duration-200 active:scale-95 cursor-pointer hover:shadow-lg hover:shadow-red-600/25"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
              </svg>
              <span>Logout</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 py-10 sm:py-14">
        {/* Clean Executive Header */}
        <div className="max-w-2xl mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 mb-4 text-[11px] font-semibold tracking-wide uppercase text-red-400 bg-red-500/10 border border-red-500/25 rounded-full">
            <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse" />
            AI Interview Prep Studio
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight leading-tight">
            Prepare smarter for your{' '}
            <span className="bg-linear-to-r from-red-500 via-rose-400 to-orange-400 bg-clip-text text-transparent">
              next interview.
            </span>
          </h1>
          <p className="text-sm sm:text-base text-zinc-400 mt-3 leading-relaxed">
            Paste the job description, upload your resume PDF, and get tailored technical questions, skill gaps, and a 5-day roadmap.
          </p>
        </div>

        {/* Inline Error Alert */}
        {error && (
          <div className="mb-6 flex items-start sm:items-center justify-between gap-3 p-3.5 rounded-xl bg-red-500/10 border border-red-500/30 text-red-300 text-sm">
            <div className="flex items-start sm:items-center gap-2.5">
              <svg className="w-4 h-4 shrink-0 mt-0.5 sm:mt-0" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z" />
              </svg>
              <span>{error}</span>
            </div>
            <button
              type="button"
              onClick={() => setError('')}
              className="text-xs font-medium text-red-300/80 hover:text-white cursor-pointer shrink-0"
            >
              Dismiss
            </button>
          </div>
        )}

        {/* Two-Column Form Grid */}
        <form
          onSubmit={handleSubmit}
          className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start"
        >
          {/* Left Column: Text Inputs */}
          <section className="lg:col-span-7 bg-zinc-900/70 backdrop-blur-md border border-zinc-800/90 rounded-2xl overflow-hidden shadow-2xl shadow-black/40 transition-colors hover:border-zinc-700/80">
            <div className="px-5 sm:px-6 py-4 border-b border-zinc-800/80 flex items-center justify-between">
              <div>
                <h2 className="text-sm font-semibold text-white">1. Role &amp; Profile Details</h2>
                <p className="text-xs text-zinc-500 mt-0.5">Context used to personalize your questions</p>
              </div>
              <span
                className={`text-[11px] font-semibold px-2.5 py-0.5 rounded-full border ${
                  isJobReady
                    ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/25'
                    : 'bg-zinc-950 text-zinc-500 border-zinc-800'
                }`}
              >
                {isJobReady ? 'Ready' : 'Required'}
              </span>
            </div>

            <div className="p-5 sm:p-6 space-y-5">
              {/* Job Description */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <label htmlFor="job-description" className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
                    Job Description <span className="text-red-500">*</span>
                  </label>
                  <span className="text-[11px] text-zinc-500 tabular-nums">
                    {jobDescription.length} chars
                  </span>
                </div>
                <textarea
                  id="job-description"
                  name="jobDescription"
                  rows={8}
                  value={jobDescription}
                  onChange={(e) => {
                    setJobDescription(e.target.value);
                    if (error) setError('');
                  }}
                  placeholder="Paste the job title, required skills, and key responsibilities..."
                  required
                  className="w-full px-4 py-3 text-sm bg-zinc-950/90 border border-zinc-800 rounded-xl text-zinc-100 placeholder-zinc-600 focus:outline-none focus:border-red-500/60 focus:ring-1 focus:ring-red-500/40 transition-all duration-150 resize-y leading-relaxed"
                />
              </div>

              {/* Self Description */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <label htmlFor="self-description" className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
                    Self Description <span className="text-zinc-600 normal-case tracking-normal">(optional)</span>
                  </label>
                  <span className="text-[11px] text-zinc-500 tabular-nums">
                    {selfDescription.length} chars
                  </span>
                </div>
                <textarea
                  id="self-description"
                  name="selfDescription"
                  rows={4}
                  value={selfDescription}
                  onChange={(e) => setSelfDescription(e.target.value)}
                  placeholder="Mention your core projects, strengths, or areas you want to practice..."
                  className="w-full px-4 py-3 text-sm bg-zinc-950/90 border border-zinc-800 rounded-xl text-zinc-100 placeholder-zinc-600 focus:outline-none focus:border-red-500/60 focus:ring-1 focus:ring-red-500/40 transition-all duration-150 resize-y leading-relaxed"
                />
              </div>
            </div>
          </section>

          {/* Right Column: Sticky Upload & Action Panel */}
          <section className="lg:col-span-5 lg:sticky lg:top-24 bg-zinc-900/70 backdrop-blur-md border border-zinc-800/90 rounded-2xl overflow-hidden shadow-2xl shadow-black/40 transition-colors hover:border-zinc-700/80">
            <div className="px-5 sm:px-6 py-4 border-b border-zinc-800/80 flex items-center justify-between">
              <div>
                <h2 className="text-sm font-semibold text-white">2. Resume Upload</h2>
                <p className="text-xs text-zinc-500 mt-0.5">Upload your CV in PDF format</p>
              </div>
              <span
                className={`text-[11px] font-semibold px-2.5 py-0.5 rounded-full border ${
                  resumeFile
                    ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/25'
                    : 'bg-zinc-950 text-zinc-500 border-zinc-800'
                }`}
              >
                {resumeFile ? 'Attached' : '.PDF'}
              </span>
            </div>

            <div className="p-5 sm:p-6 space-y-5">
              {/* Drag & Drop PDF Zone */}
              <div>
                <label
                  htmlFor="resume-upload"
                  onDragOver={(e) => {
                    e.preventDefault();
                    setIsDragging(true);
                  }}
                  onDragLeave={(e) => {
                    e.preventDefault();
                    setIsDragging(false);
                  }}
                  onDrop={(e) => {
                    e.preventDefault();
                    setIsDragging(false);
                    handleFileChange(e.dataTransfer.files?.[0]);
                  }}
                  className={`flex flex-col items-center justify-center w-full border-2 border-dashed rounded-xl px-4 py-10 cursor-pointer transition-all duration-150 text-center ${
                    isDragging
                      ? 'border-red-500 bg-red-500/10'
                      : resumeFile
                      ? 'border-emerald-500/40 bg-emerald-500/5 hover:bg-emerald-500/10'
                      : 'border-zinc-700 bg-zinc-950/70 hover:border-red-500/50 hover:bg-red-500/5'
                  }`}
                >
                  <div
                    className={`w-11 h-11 rounded-xl flex items-center justify-center mb-3 border transition-colors ${
                      resumeFile
                        ? 'bg-emerald-500/15 border-emerald-500/30 text-emerald-400'
                        : 'bg-zinc-900 border-zinc-800 text-red-400'
                    }`}
                  >
                    {resumeFile ? (
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                      </svg>
                    ) : (
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
                      </svg>
                    )}
                  </div>

                  {resumeFile ? (
                    <div className="w-full px-2">
                      <p className="text-sm font-medium text-emerald-300 truncate">
                        {resumeFile.name}
                      </p>
                      <p className="text-xs text-zinc-500 mt-1">
                        {(resumeFile.size / 1024).toFixed(1)} KB • Click or drop to replace
                      </p>
                    </div>
                  ) : (
                    <div>
                      <p className="text-sm font-medium text-zinc-200">
                        {isDragging ? 'Drop your PDF here' : 'Click to upload or drag & drop'}
                      </p>
                      <p className="text-xs text-zinc-500 mt-1">
                        Supports .pdf files
                      </p>
                    </div>
                  )}

                  <input
                    id="resume-upload"
                    name="resume"
                    type="file"
                    accept="application/pdf,.pdf"
                    onChange={(e) => handleFileChange(e.target.files?.[0])}
                    className="hidden"
                  />
                </label>

                {resumeFile && (
                  <button
                    type="button"
                    onClick={() => setResumeFile(null)}
                    className="mt-2.5 text-xs font-medium text-zinc-400 hover:text-red-400 transition-colors cursor-pointer"
                  >
                    Remove attached file
                  </button>
                )}
              </div>

              {/* Minimal Feature Checklist */}
              <div className="border-t border-zinc-800/80 pt-4 space-y-2 text-xs text-zinc-400">
                <div className="flex items-center gap-2">
                  <span className="text-red-400 font-bold">✓</span>
                  <span>Match score &amp; priority skill gaps</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-red-400 font-bold">✓</span>
                  <span>Tailored technical &amp; behavioral Q&amp;A</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-red-400 font-bold">✓</span>
                  <span>Actionable 5-day preparation plan</span>
                </div>
              </div>

              {/* Progress Bar (Shown while generating) */}
              {loading && (
                <div className="p-3.5 rounded-xl bg-zinc-950 border border-zinc-800 space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-zinc-300 font-medium">
                      {currentStep.text}
                    </span>
                    <span className="text-red-400 font-semibold tabular-nums">
                      {currentStep.progress}%
                    </span>
                  </div>
                  <div className="w-full h-1.5 bg-zinc-800 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-linear-to-r from-red-600 to-rose-400 rounded-full transition-all duration-700 ease-out"
                      style={{ width: `${currentStep.progress}%` }}
                    />
                  </div>
                </div>
              )}

              {/* Primary Action Button */}
              <button
                type="submit"
                disabled={loading}
                className={`w-full font-semibold py-3.5 rounded-xl transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer active:scale-[0.98] disabled:opacity-75 disabled:cursor-not-allowed ${
                  isReady || loading
                    ? 'bg-linear-to-r from-red-600 to-rose-500 hover:from-red-500 hover:to-rose-400 text-white shadow-lg shadow-red-600/25'
                    : 'bg-zinc-800 hover:bg-zinc-700 text-zinc-300'
                }`}
              >
                {loading ? (
                  <>
                    <svg className="animate-spin h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                    </svg>
                    <span>Generating Report...</span>
                  </>
                ) : (
                  <>
                    <span>Generate Interview Report</span>
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                    </svg>
                  </>
                )}
              </button>

              <p className="text-[11px] text-center text-zinc-500">
                Your resume is processed securely and kept private.
              </p>
            </div>
          </section>
        </form>
      </main>
    </div>
  );
};

export default Home;