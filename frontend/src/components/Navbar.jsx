import logo from "../assets/logo.png";
import { Link, useNavigate } from "react-router-dom";
import { Bot, Sparkles } from "lucide-react";

export default function Navbar() {
  const navigate = useNavigate();

  return (
    <>
      {/* Dynamic Announcement Banner */}
      <div className="relative overflow-hidden bg-gradient-to-r from-blue-700 via-indigo-700 to-violet-800 text-white py-2 text-center text-xs font-semibold tracking-wider uppercase z-50 shadow-md">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-white/10 to-transparent pointer-events-none"></div>
        <div className="flex items-center justify-center gap-2 relative">
          <Sparkles className="w-3.5 h-3.5 animate-pulse text-cyan-300" />
          <span>AgentForge v2.0 • Live Hackathon Build • Multi-Agent Autonomous Pipeline</span>
          <Sparkles className="w-3.5 h-3.5 animate-pulse text-cyan-300" />
        </div>
      </div>

      {/* Main Navbar */}
      <header className="sticky top-0 z-40 backdrop-blur-xl bg-[#050814]/80 border-b border-white/10">
        <div className="max-w-7xl mx-auto flex items-center justify-between px-6 h-20">
          
          {/* Logo Brand Block */}
          <Link to="/" className="flex items-center gap-3.5 group">
            <div className="relative">
              <div className="absolute -inset-1 rounded-xl bg-gradient-to-r from-cyan-400 to-indigo-500 opacity-30 blur group-hover:opacity-75 transition duration-300"></div>
              {logo ? (
                <img
                  src={logo}
                  alt="AgentForge Logo"
                  className="relative w-11 h-11 object-contain rounded-xl border border-white/10 bg-[#070b16] p-1"
                />
              ) : (
                <div className="relative w-11 h-11 rounded-xl bg-gradient-to-br from-cyan-400 to-indigo-600 flex items-center justify-center text-white">
                  <Bot size={22} />
                </div>
              )}
            </div>

            <div>
              <h1 className="text-xl font-bold tracking-tight text-white group-hover:text-cyan-400 transition-colors">
                AgentForge
              </h1>
              <p className="text-[10px] uppercase font-bold tracking-[.18em] text-cyan-400/90">
                Multi-Agent Runtime
              </p>
            </div>
          </Link>

          {/* Navigation Links */}
          <nav className="hidden md:flex items-center gap-8 text-sm font-medium">
            <Link to="/" className="text-slate-300 hover:text-cyan-400 transition duration-200">
              Home
            </Link>
            <Link to="/workspace" className="text-slate-300 hover:text-cyan-400 transition duration-200">
              Developer Workspace
            </Link>
            <a 
              href="https://github.com" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="text-slate-300 hover:text-cyan-400 transition duration-200"
            >
              Documentation
            </a>
          </nav>

          {/* Call-to-Action Action Button */}
          <div className="flex items-center gap-4">
            <button
              onClick={() => navigate("/workspace")}
              className="relative inline-flex items-center justify-center p-0.5 mb-2 me-2 overflow-hidden text-xs font-semibold text-white rounded-xl group bg-gradient-to-br from-cyan-500 to-blue-600 group-hover:from-cyan-500 group-hover:to-blue-600 hover:text-white focus:ring-2 focus:outline-none focus:ring-cyan-800 transition shadow-lg shadow-cyan-500/20"
            >
              <span className="relative px-5 py-2.5 transition-all ease-in duration-75 bg-[#050814] rounded-lg group-hover:bg-opacity-0">
                Launch Workspace →
              </span>
            </button>
          </div>

        </div>
      </header>
    </>
  );
}