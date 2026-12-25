const LoadingScreen = ({ message = "Loading..." }) => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-b from-slate-50 to-slate-100 px-4">
      <div className="w-full max-w-xs bg-white/80 backdrop-blur-sm border border-slate-200/60 rounded-2xl shadow-lg shadow-slate-200/50 p-8 flex flex-col items-center text-center">
        
        {/* Brand Icon with Dual-Ring Spinner */}
        <div className="relative flex items-center justify-center w-16 h-16 mb-5">
          {/* Outer subtle track */}
          <div className="absolute inset-0 rounded-full border-4 border-indigo-100"></div>
          {/* Spinning gradient-like arc */}
          <div className="absolute inset-0 rounded-full border-4 border-transparent border-t-indigo-600 border-r-indigo-400 animate-spin"></div>
          {/* Center tiny resume icon */}
          <div className="w-8 h-8 rounded-lg bg-indigo-50 text-indigo-600 flex items-center justify-center">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
          </div>
        </div>

        {/* Message */}
        <p className="text-slate-800 font-semibold text-sm tracking-tight">
          {message}
        </p>

        {/* Sub-text + Animated Dots */}
        <div className="flex items-center gap-1 mt-2">
          <span className="text-xs text-slate-500">Please wait a moment</span>
          <span className="flex gap-0.5 ml-0.5">
            <span className="w-1 h-1 bg-indigo-500 rounded-full animate-bounce [animation-delay:-0.3s]"></span>
            <span className="w-1 h-1 bg-indigo-500 rounded-full animate-bounce [animation-delay:-0.15s]"></span>
            <span className="w-1 h-1 bg-indigo-500 rounded-full animate-bounce"></span>
          </span>
        </div>

      </div>
    </div>
  );
};

export default LoadingScreen;