import { Link } from 'react-router-dom';
import { Hammer, Home, Building2, TrendingUp } from 'lucide-react';

export function SeahomeRentalPlatformPage() {
  return (
    <div className="relative min-h-[80vh] flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 overflow-hidden bg-gradient-to-b from-sky-50/50 via-white to-slate-50">

      {/* Decorative ambient background blur lights */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-sky-200/40 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-72 h-72 bg-blue-100/30 rounded-full blur-2xl pointer-events-none" />
      <div className="absolute top-10 left-10 w-80 h-80 bg-indigo-100/30 rounded-full blur-2xl pointer-events-none" />

      <div className="relative w-full max-w-3xl mx-auto">

        {/* Main Glassmorphic Card */}
        <div className="bg-white/80 backdrop-blur-xl border border-sky-100 shadow-2xl shadow-sky-900/10 rounded-3xl p-6 sm:p-10 lg:p-12 text-center relative overflow-hidden">

          {/* Top Decorative Banner Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-sky-100/80 text-sky-700 text-xs font-bold tracking-wide uppercase mb-6 shadow-xs border border-sky-200/50">
            <Hammer className="w-3.5 h-3.5 text-sky-600 animate-bounce" />
            <span>Page Under Development</span>
          </div>

          {/* Sora Bird Character Section */}
          <div className="relative my-6 flex flex-col items-center justify-center">

            {/* Speech Bubble */}
            <div className="relative mb-3 bg-gradient-to-r from-sky-600 to-blue-600 text-white text-xs sm:text-sm font-semibold py-2 px-5 rounded-2xl shadow-lg shadow-sky-500/25 animate-pulse">
              <span>Hi, I'm Sora! We're building something amazing here!</span>
              <div className="absolute left-1/2 -bottom-2 -translate-x-1/2 w-0 h-0 border-x-8 border-x-transparent border-t-8 border-t-blue-600" />
            </div>

            {/* Sora Bird Image Container */}
            <div className="relative w-44 h-44 sm:w-56 sm:h-56 flex items-center justify-center group">
              <div className="absolute inset-0 bg-gradient-to-tr from-sky-400 to-blue-500 rounded-full opacity-20 blur-xl group-hover:opacity-30 transition-opacity" />
              <img
                src="/Sora.png"
                alt="Sora Character - SeaHome Net"
                className="w-full h-full object-contain drop-shadow-xl transform group-hover:scale-105 transition-transform duration-300"
                onError={(e) => {
                  // Fallback if Sora.png path has any resolution issue
                  (e.target as HTMLImageElement).src = '/BlueBirdBuyPage.png';
                }}
              />
            </div>
          </div>

          {/* Headline & Description */}
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-black text-slate-900 tracking-tight leading-tight mt-4">
            SeaHome <span className="bg-gradient-to-r from-sky-600 to-blue-600 bg-clip-text text-transparent">Rental Platform</span> <br className="hidden sm:inline" />
            is Coming Soon!
          </h1>

          {/* Alternative Quick Navigation Links */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3 pt-4 text-xs font-semibold text-slate-600">
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 transition-colors"
            >
              <Home className="w-3.5 h-3.5 text-slate-500" />
              <span>Back to Home</span>
            </Link>

            <Link
              to="/buy"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-slate-200 hover:border-sky-300 hover:bg-sky-50 text-sky-700 transition-colors"
            >
              <Building2 className="w-3.5 h-3.5 text-sky-600" />
              <span>Explore Buy</span>
            </Link>

            <Link
              to="/invest"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-slate-200 hover:border-sky-300 hover:bg-sky-50 text-sky-700 transition-colors"
            >
              <TrendingUp className="w-3.5 h-3.5 text-sky-600" />
              <span>Invest Deals</span>
            </Link>
          </div>

        </div>
      </div>
    </div>
  );
}

export default SeahomeRentalPlatformPage;
