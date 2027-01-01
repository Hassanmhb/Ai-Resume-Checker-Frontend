import { useState } from 'react';
import { useAuth } from '../hooks/AuthHook';
import { useNavigate, Link } from 'react-router-dom';

// Helper to check if a password is strong
const getPasswordChecks = (pwd) => ({
  length: pwd.length >= 8,
  upper: /[A-Z]/.test(pwd),
  lower: /[a-z]/.test(pwd),
  number: /[0-9]/.test(pwd),
  symbol: /[^A-Za-z0-9]/.test(pwd),
});

const Register = () => {
  const { loading, handlerRegister } = useAuth();
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  // Live password strength calculation
  const checks = getPasswordChecks(password);
  const passedCount = Object.values(checks).filter(Boolean).length;
  const isStrongPassword = passedCount === 5;

  const strengthLabel =
    password.length === 0
      ? ''
      : passedCount <= 2
      ? 'Weak'
      : passedCount <= 4
      ? 'Medium'
      : 'Strong';

  const strengthColor =
    passedCount <= 2
      ? 'bg-red-500'
      : passedCount <= 4
      ? 'bg-amber-500'
      : 'bg-emerald-500';

  const strengthTextColor =
    passedCount <= 2
      ? 'text-red-400'
      : passedCount <= 4
      ? 'text-amber-400'
      : 'text-emerald-400';

  // Form submit handler (same auth logic + strong password check)
  const handler = async (e) => {
    e.preventDefault();
    setError('');

    // Block weak passwords before calling the register API
    if (!isStrongPassword) {
      setError(
        'Password must be strong: use at least 8 characters with uppercase, lowercase, a number, and a special character.'
      );
      return;
    }

    try {
      await handlerRegister({
        username: username.trim(),
        email: email.trim(),
        password,
      });
      navigate('/');
    } catch (err) {
      const msg =
        err?.response?.data?.message ||
        err?.message ||
        'Registration failed! Please check your details and try again.';
      setError(msg);
      console.log(err);
    }
  };

  return (
    <div className="min-h-screen bg-[#09090b] text-zinc-100 relative flex flex-col lg:flex-row overflow-x-hidden selection:bg-red-500/30 selection:text-red-100">
      {/* Same Ambient Red Glow & Grid Background as Home.jsx */}
      <div className="pointer-events-none fixed inset-x-0 top-0 h-[440px] bg-[radial-gradient(ellipse_60%_50%_at_50%_-10%,rgba(239,68,68,0.18),transparent)]" />
      <div className="pointer-events-none fixed inset-0 bg-[linear-gradient(to_right,#27272a1a_1px,transparent_1px),linear-gradient(to_bottom,#27272a1a_1px,transparent_1px)] bg-[size:40px_40px]" />

      {/* Mobile Top Brand Header */}
      <div className="lg:hidden relative z-10 px-6 pt-8 pb-4">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-linear-to-tr from-red-600 to-rose-500 flex items-center justify-center shadow-lg shadow-red-600/30">
              <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" strokeWidth="2.3" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
            </div>
            <span className="text-lg font-bold tracking-tight text-white">
              Resume<span className="text-red-500">AI</span>
            </span>
          </div>
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-red-500/10 border border-red-500/25 text-red-400 text-[11px] font-semibold">
            <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse" />
            Pro Studio
          </span>
        </div>
        <h1 className="text-xl font-bold text-white leading-snug">
          Turn your resume into an interview magnet.
        </h1>
      </div>

      {/* Desktop Left Side: Branding Panel */}
      <div className="hidden lg:flex lg:w-1/2 relative z-10 flex-col justify-between p-12 border-r border-zinc-800/80">
        {/* Brand Logo */}
        <div className="flex items-center gap-2.5">
          <div className="w-10 h-10 rounded-xl bg-linear-to-tr from-red-600 to-rose-500 flex items-center justify-center shadow-lg shadow-red-600/30">
            <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" strokeWidth="2.3" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
          </div>
          <span className="text-xl font-bold tracking-tight text-white">
            Resume<span className="text-red-500">AI</span>
          </span>
          <span className="px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-red-400 bg-red-500/10 border border-red-500/20 rounded-md">
            Pro
          </span>
        </div>

        {/* Hero Copy & Features */}
        <div className="my-auto py-8 max-w-md">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-500/10 border border-red-500/25 text-red-400 text-xs font-semibold mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse" />
            AI Career Assistant
          </div>

          <h1 className="text-4xl font-extrabold leading-tight text-white mb-4">
            Turn your resume into an{' '}
            <span className="bg-linear-to-r from-red-500 via-rose-400 to-orange-400 bg-clip-text text-transparent">
              interview magnet.
            </span>
          </h1>
          <p className="text-zinc-400 text-sm leading-relaxed mb-8">
            Create your free account to analyze your CV against job descriptions and prepare with realistic AI-generated questions.
          </p>

          <div className="space-y-4">
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 rounded-lg bg-red-500/10 border border-red-500/25 flex items-center justify-center shrink-0 mt-0.5">
                <svg className="w-4 h-4 text-red-400" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
              </div>
              <div>
                <h3 className="text-sm font-semibold text-white">Instant Match Score</h3>
                <p className="text-xs text-zinc-400">See how closely your resume fits the target role.</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="w-8 h-8 rounded-lg bg-red-500/10 border border-red-500/25 flex items-center justify-center shrink-0 mt-0.5">
                <svg className="w-4 h-4 text-red-400" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
                </svg>
              </div>
              <div>
                <h3 className="text-sm font-semibold text-white">Custom Interview Reports</h3>
                <p className="text-xs text-zinc-400">Get technical &amp; behavioral questions tailored to your skills.</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="w-8 h-8 rounded-lg bg-red-500/10 border border-red-500/25 flex items-center justify-center shrink-0 mt-0.5">
                <svg className="w-4 h-4 text-red-400" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <div>
                <h3 className="text-sm font-semibold text-white">5-Day Study Roadmap</h3>
                <p className="text-xs text-zinc-400">Know exactly what to improve before applying.</p>
              </div>
            </div>
          </div>
        </div>

        <p className="text-xs text-zinc-500">
          Your data stays private and secure.
        </p>
      </div>

      {/* Right Side: Register Form Card */}
      <div className="w-full lg:w-1/2 relative z-10 flex-1 flex items-center justify-center px-4 py-8 lg:py-12">
        <div className="w-full max-w-md bg-zinc-900/70 backdrop-blur-xl border border-zinc-800/90 rounded-2xl shadow-2xl shadow-black/50 p-7 sm:p-9">
          <div className="mb-6">
            <h2 className="text-2xl font-bold text-white tracking-tight">
              Create Account
            </h2>
            <p className="text-zinc-400 text-sm mt-1">
              Start analyzing your resume with AI in seconds
            </p>
          </div>

          {/* Inline Error Alert */}
          {error && (
            <div className="mb-5 p-3.5 rounded-xl bg-red-500/10 border border-red-500/30 text-red-300 text-xs sm:text-sm leading-relaxed">
              {error}
            </div>
          )}

          <form onSubmit={handler} className="space-y-4">
            {/* Full Name */}
            <div>
              <label
                htmlFor="register-username"
                className="block text-xs font-semibold uppercase tracking-wider text-zinc-400 mb-1.5"
              >
                Full Name
              </label>
              <input
                id="register-username"
                name="username"
                autoComplete="name"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                disabled={loading}
                type="text"
                placeholder="Enter your full name"
                required
                className="w-full px-4 py-2.5 text-sm bg-zinc-950/90 border border-zinc-800 rounded-xl text-zinc-100 placeholder-zinc-600 focus:outline-none focus:border-red-500/60 focus:ring-1 focus:ring-red-500/40 transition disabled:opacity-60"
              />
            </div>

            {/* Email Address */}
            <div>
              <label
                htmlFor="register-email"
                className="block text-xs font-semibold uppercase tracking-wider text-zinc-400 mb-1.5"
              >
                Email Address
              </label>
              <input
                id="register-email"
                name="email"
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                disabled={loading}
                type="email"
                placeholder="you@example.com"
                required
                className="w-full px-4 py-2.5 text-sm bg-zinc-950/90 border border-zinc-800 rounded-xl text-zinc-100 placeholder-zinc-600 focus:outline-none focus:border-red-500/60 focus:ring-1 focus:ring-red-500/40 transition disabled:opacity-60"
              />
            </div>

            {/* Password with Eye Toggle & Live Strength Meter */}
            <div>
              <label
                htmlFor="register-password"
                className="block text-xs font-semibold uppercase tracking-wider text-zinc-400 mb-1.5"
              >
                Password
              </label>
              <div className="relative">
                <input
                  id="register-password"
                  name="password"
                  autoComplete="new-password"
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    if (error) setError('');
                  }}
                  disabled={loading}
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Min. 8 chars (Aa, 1, @#$)"
                  required
                  className="w-full pl-4 pr-11 py-2.5 text-sm bg-zinc-950/90 border border-zinc-800 rounded-xl text-zinc-100 placeholder-zinc-600 focus:outline-none focus:border-red-500/60 focus:ring-1 focus:ring-red-500/40 transition disabled:opacity-60"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  className="absolute inset-y-0 right-0 flex items-center px-3.5 text-zinc-500 hover:text-red-400 transition cursor-pointer"
                >
                  {showPassword ? (
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" />
                    </svg>
                  ) : (
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                    </svg>
                  )}
                </button>
              </div>

              {/* Password Strength Indicator (only visible once user starts typing) */}
              {password.length > 0 && (
                <div className="mt-2.5 space-y-2">
                  <div className="flex items-center justify-between text-[11px]">
                    <span className="text-zinc-500">Password strength</span>
                    <span className={`font-semibold ${strengthTextColor}`}>
                      {strengthLabel}
                    </span>
                  </div>
                  <div className="w-full h-1.5 bg-zinc-800 rounded-full overflow-hidden">
                    <div
                      className={`h-full transition-all duration-300 ${strengthColor}`}
                      style={{ width: `${(passedCount / 5) * 100}%` }}
                    />
                  </div>
                  <p className="text-[11px] text-zinc-500 leading-relaxed">
                    Use 8+ chars with{' '}
                    <span className={checks.upper ? 'text-emerald-400' : 'text-zinc-500'}>uppercase</span>,{' '}
                    <span className={checks.lower ? 'text-emerald-400' : 'text-zinc-500'}>lowercase</span>,{' '}
                    <span className={checks.number ? 'text-emerald-400' : 'text-zinc-500'}>number</span>, and{' '}
                    <span className={checks.symbol ? 'text-emerald-400' : 'text-zinc-500'}>symbol</span>.
                  </p>
                </div>
              )}
            </div>

            {/* Submit Button with Spinner */}
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-linear-to-r from-red-600 to-rose-500 hover:from-red-500 hover:to-rose-400 text-white font-semibold py-3 rounded-xl shadow-lg shadow-red-600/25 transition-all duration-200 active:scale-[0.98] cursor-pointer mt-2 flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
            >
              {loading ? (
                <>
                  <svg className="animate-spin h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                  </svg>
                  <span>Creating account...</span>
                </>
              ) : (
                'Create Free Account'
              )}
            </button>
          </form>

          {/* Footer Link */}
          <p className="text-center text-sm text-zinc-400 mt-6 pt-5 border-t border-zinc-800/80">
            Already have an account?{' '}
            <Link to="/login" className="text-red-400 font-semibold hover:text-red-300 hover:underline">
              Sign In
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Register;