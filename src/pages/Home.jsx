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
    <div className="min-h-screen bg-slate-950 text-slate-200">
      {/* Navbar */}
      <header className="sticky top-0 z-10 bg-slate-900/80 backdrop-blur border-b border-slate-800">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-linear-to-tr from-indigo-500 to-cyan-400 text-white flex items-center justify-center shadow-lg shadow-indigo-500/20">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
            </div>
            <span className="text-lg font-bold tracking-tight text-white">
              ResumeAI<span className="text-cyan-400">.</span>
            </span>
          </div>

          <div className="flex items-center gap-3">
            {user?.username && (
              <span className="hidden sm:inline text-sm text-slate-400">
                Hi, <strong className="text-slate-100">{user.username}</strong>
              </span>
            )}
            <button
              type="button"
              onClick={handleLogout}
              className="px-3.5 py-1.5 text-sm font-medium text-slate-200 bg-slate-800 hover:bg-slate-700 border border-slate-700 rounded-lg transition cursor-pointer"
            >
              Logout
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-5xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
        {/* Heading */}
        <div className="text-center max-w-2xl mx-auto mb-8">
          <span className="inline-block px-3 py-1 mb-3 text-xs font-semibold text-cyan-300 bg-indigo-500/15 border border-indigo-400/25 rounded-full">
            AI-Powered Interview Prep
          </span>
          <h1 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
            Create Your Personalized Interview Plan
          </h1>
          <p className="text-sm sm:text-base text-slate-400 mt-2">
            Paste the job details, upload your CV, and get tailored technical &amp; behavioral questions in seconds.
          </p>
        </div>

        {/* Inline Error */}
        {error && (
          <div className="max-w-4xl mx-auto mb-5 p-3.5 rounded-xl bg-red-500/10 border border-red-500/30 text-red-300 text-sm">
            {error}
          </div>
        )}

        {/* Form Card */}
        <form
          onSubmit={handleSubmit}
          className="grid grid-cols-1 lg:grid-cols-5 gap-6 items-start"
        >
          {/* Left Column: Descriptions */}
          <div className="lg:col-span-3 bg-slate-900 rounded-2xl shadow-xl border border-slate-800 p-6 space-y-5">
            <div>
              <label htmlFor="job-description" className="block text-sm font-semibold text-slate-200 mb-1.5">
                Job Description <span className="text-rose-400">*</span>
              </label>
              <textarea
                id="job-description"
                name="jobDescription"
                rows={6}
                value={jobDescription}
                onChange={(e) => setJobDescription(e.target.value)}
                placeholder="Paste the job role, required skills, and responsibilities..."
                required
                className="w-full px-4 py-3 text-sm bg-slate-950/70 border border-slate-700 rounded-xl text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition resize-y"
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
                className="w-full px-4 py-3 text-sm bg-slate-950/70 border border-slate-700 rounded-xl text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition resize-y"
              />
            </div>
          </div>

          {/* Right Column: Resume Upload & Action */}
          <div className="lg:col-span-2 bg-slate-900 rounded-2xl shadow-xl border border-slate-800 p-6 space-y-5">
            <div>
              <label htmlFor="resume-upload" className="block text-sm font-semibold text-slate-200 mb-1.5">
                Upload Resume (PDF) <span className="text-rose-400">*</span>
              </label>

              <label
                htmlFor="resume-upload"
                className="flex flex-col items-center justify-center w-full border-2 border-dashed border-slate-700 hover:border-indigo-500 bg-slate-950/60 hover:bg-indigo-500/10 rounded-xl px-4 py-8 cursor-pointer transition text-center"
              >
                <div className="w-11 h-11 rounded-full bg-indigo-500/20 text-indigo-400 flex items-center justify-center mb-3">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
                  </svg>
                </div>

                {resumeFile ? (
                  <div className="w-full">
                    <p className="text-sm font-semibold text-cyan-300 truncate">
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
                  className="mt-2 text-xs font-medium text-rose-400 hover:underline cursor-pointer"
                >
                  Remove file
                </button>
              )}
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-linear-to-r from-indigo-600 to-cyan-600 hover:from-indigo-500 hover:to-cyan-500 text-white font-semibold py-3 rounded-xl shadow-lg shadow-indigo-900/40 transition cursor-pointer flex items-center justify-center gap-2 disabled:opacity-70"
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
                'Generate Interview Report'
              )}
            </button>

            <p className="text-xs text-center text-slate-500">
              Your resume is analyzed securely and never shared.
            </p>
          </div>
        </form>
      </main>
    </div>
  );
};

export default Home;