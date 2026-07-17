import { useNavigate } from "react-router-dom";
import { Sparkles, Terminal, Cpu, Blocks, ArrowRight } from "lucide-react";

export default function Hero() {
  const navigate = useNavigate();

  return (
    <section className="relative min-h-[calc(100vh-80px)] bg-[#050814] flex flex-col justify-center items-center px-6 overflow-hidden">
      {/* Decorative Blur Backdrops */}
      <div className="absolute top-1/4 left-1/4 w-[350px] h-[350px] bg-cyan-500/10 rounded-full blur-[100px] pointer-events-none"></div>
      <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-indigo-600/15 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-blue-900/5 via-transparent to-transparent pointer-events-none"></div>

      {/* Grid Pattern Layer */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.015)_1px,_transparent_1px),_linear-gradient(90deg,_rgba(255,255,255,0.015)_1px,_transparent_1px)] bg-[size:32px_32px] pointer-events-none"></div>

      <div className="max-w-5xl text-center relative z-10 space-y-8 my-16">
        
        {/* Animated Brand Pill */}
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-400/20 text-cyan-300 text-xs font-semibold uppercase tracking-wider shadow-inner shadow-cyan-400/5 animate-pulse">
          <Sparkles className="w-3.5 h-3.5" />
          Autonomous Multi-Agent Platform
        </div>

        {/* Title */}
        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-white leading-none">
          Deploy Your Autonomous
          <br />
          <span className="blue-gradient-text">Software Engineering</span> Team
        </h1>

        {/* Subtitle */}
        <p className="text-slate-400 text-base md:text-xl max-w-3xl mx-auto leading-relaxed font-normal">
          AgentForge behaves like **ChatGPT + Cursor + Blackbox AI**. Describe your system to let 
          **Hermes** orchestrate **OpenClaw** and **QA Agent** on the **Antigravity** runtime to build, 
          explain, review, and test your codebase instantly.
        </p>

        {/* CTA Button Group */}
        <div className="flex flex-col sm:flex-row justify-center items-center gap-4 pt-4">
          <button
            onClick={() => navigate("/workspace")}
            className="w-full sm:w-auto px-8 py-4 bg-gradient-to-r from-cyan-400 via-blue-500 to-indigo-600 text-[#050814] font-extrabold rounded-xl shadow-lg shadow-cyan-500/20 hover:scale-[1.02] hover:shadow-cyan-400/30 transition duration-300 flex items-center justify-center gap-2 text-base group"
          >
            Launch Engineering Console
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>
          
          <button
            onClick={() => navigate("/workspace")}
            className="w-full sm:w-auto px-8 py-4 bg-white/5 hover:bg-white/10 text-slate-200 border border-white/10 hover:border-white/20 font-bold rounded-xl transition duration-300 flex items-center justify-center gap-2 text-base"
          >
            <Terminal className="w-4 h-4 text-cyan-400" />
            Paste Error Logs
          </button>
        </div>

        {/* Dynamic Feature Blocks */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto pt-16">
          {[
            { icon: <Blocks className="w-5 h-5 text-cyan-400" />, label: "Project Generator", desc: "Build complete repos" },
            { icon: <Cpu className="w-5 h-5 text-indigo-400" />, label: "Screenshot Fixer", desc: "Resolve layout & syntax" },
            { icon: <Terminal className="w-5 h-5 text-purple-400" />, label: "Error Analyzer", desc: "Debug stack traces" },
            { icon: <Sparkles className="w-5 h-5 text-pink-400" />, label: "Code Reviewer", desc: "Audit security & speed" }
          ].map((item, index) => (
            <div key={index} className="glass-card rounded-2xl p-5 text-left border border-white/5 space-y-2">
              <div className="p-2.5 rounded-lg bg-white/5 w-fit">{item.icon}</div>
              <h4 className="text-sm font-bold text-slate-100">{item.label}</h4>
              <p className="text-xs text-slate-400">{item.desc}</p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}