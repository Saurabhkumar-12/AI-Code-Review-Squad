import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { 
  ShieldAlert, 
  Sparkles, 
  Cpu, 
  AlertTriangle, 
  HelpCircle, 
  Layers, 
  CheckCircle2, 
  Loader2, 
  FileText, 
  Code2, 
  Info, 
  Trash2, 
  Terminal, 
  Eye, 
  FileCode,
  Flame,
  ArrowRight
} from 'lucide-react';

const API_URL = import.meta.env.VITE_API_URL || '';

// Simple Markdown parser for the Orchestrator summary
function MarkdownRenderer({ content }) {
  if (!content) return null;
  
  const lines = content.split('\n');
  return (
    <div className="markdown-body text-slate-300 space-y-3">
      {lines.map((line, index) => {
        // Headers
        if (line.startsWith('### ')) {
          return <h3 key={index} className="text-lg font-bold text-sky-400 mt-4 mb-2">{line.replace('### ', '')}</h3>;
        }
        if (line.startsWith('## ')) {
          return <h2 key={index} className="text-xl font-bold text-slate-100 mt-5 mb-2 border-b border-slate-800 pb-1">{line.replace('## ', '')}</h2>;
        }
        if (line.startsWith('# ')) {
          return <h1 key={index} className="text-2xl font-bold text-slate-50 mt-6 mb-3">{line.replace('# ', '')}</h1>;
        }
        
        // Bullet list
        if (line.trim().startsWith('- ') || line.trim().startsWith('* ')) {
          const listText = line.trim().substring(2);
          // Simple bold formatting inside list items
          return (
            <ul key={index} className="list-disc pl-5 my-1 text-slate-300">
              <li>{parseBoldText(listText)}</li>
            </ul>
          );
        }
        
        // Plain paragraph or blank line
        if (line.trim() === '') {
          return <div key={index} className="h-2"></div>;
        }
        
        return <p key={index} className="text-slate-300 leading-relaxed text-sm">{parseBoldText(line)}</p>;
      })}
    </div>
  );
}

// Utility to render text with **bold** markers
function parseBoldText(text) {
  const parts = text.split(/(\*\*.*?\*\*)/g);
  return parts.map((part, i) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return <strong key={i} className="text-sky-300 font-semibold">{part.slice(2, -2)}</strong>;
    }
    return part;
  });
}

export default function Dashboard() {
  const [diff, setDiff] = useState('');
  const [repoContext, setRepoContext] = useState('');
  const [loading, setLoading] = useState(false);
  const [reviewResult, setReviewResult] = useState(null);
  const [error, setError] = useState(null);
  const [activeTab, setActiveTab] = useState('overview'); // 'overview' | 'diff'
  const [selectedFinding, setSelectedFinding] = useState(null);
  
  // Loading phase steps simulation to excite the user
  const [loadingPhase, setLoadingPhase] = useState(0);
  const phases = [
    'Initializing Code Review Orchestrator...',
    'Invoking Security Agent (Scanning for vulnerabilities & secrets)...',
    'Invoking Style Agent (Validating guidelines & formatting)...',
    'Invoking Test Coverage Agent (Checking boundary tests & edge cases)...',
    'Invoking Architecture Agent (Analyzing design principles & SOLID)...',
    'Running Orchestrator (Deduplicating findings & composing summary)...',
    'Finalizing Report...'
  ];

  useEffect(() => {
    let interval;
    if (loading) {
      setLoadingPhase(0);
      interval = setInterval(() => {
        setLoadingPhase(prev => {
          if (prev < phases.length - 1) {
            return prev + 1;
          }
          return prev;
        });
      }, 3500); // cycle through agent activations
    } else {
      setLoadingPhase(0);
    }
    return () => clearInterval(interval);
  }, [loading]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!diff.trim()) return;

    setLoading(true);
    setError(null);
    setReviewResult(null);
    setSelectedFinding(null);

    try {
      const response = await axios.post(`${API_URL}/api/review`, {
        diff,
        repoContext
      });
      setReviewResult(response.data);
      setActiveTab('overview');
    } catch (err) {
      console.error(err);
      setError(
        err.response?.data?.error || 
        err.message || 
        'Could not connect to the review backend. Ensure the server is running.'
      );
    } finally {
      setLoading(false);
    }
  };

  const handleClear = () => {
    setDiff('');
    setRepoContext('');
    setReviewResult(null);
    setError(null);
    setSelectedFinding(null);
  };

  const handleLoadSample = () => {
    const sampleDiff = `diff --git a/services/authService.js b/services/authService.js
index 92a3f01..d452a8a 100644
--- a/services/authService.js
+++ b/services/authService.js
@@ -1,22 +1,38 @@
-const jwt = require('jsonwebtoken');
+const jwt = require('jsonwebtoken');
+const crypto = require('crypto');
 
-function loginUser(username, password) {
-  // TODO: Implement database lookup
-  if (username === 'admin' && password === 'SecretAdminPass123!') {
-    return jwt.sign({ user: username, role: 'admin' }, 'super-secret-key-dont-share');
-  }
-  return null;
-}
+const JWT_SECRET = process.env.JWT_SECRET || 'fallback-dev-secret';
+
+// In-memory session store
+const activeSessions = new Map();
 
+function loginUser(username, password, dbConnection) {
+  // Style check: missing parameter validations, hardcoded values
+  // Security issue: raw SQL query without query params (SQL Injection vulnerable)
+  const query = "SELECT * FROM users WHERE username = '" + username + "' AND password = '" + password + "'";
+  const user = dbConnection.query(query);
+  
+  if (user) {
+    // Architecture issue: coupling of authentication and token creation
+    const token = jwt.sign(
+      { id: user.id, username: user.username, role: user.role },
+      JWT_SECRET,
+      { expiresIn: '1h' }
+    );
+    
+    activeSessions.set(user.id, token);
+    return token;
+  }
+  return null;
+}
+
+// Missing unit tests for the functions below
+function revokeSession(userId) {
+  activeSessions.delete(userId);
+  return true;
+}
 
-module.exports = { loginUser };
+module.exports = { 
+  loginUser,
+  revokeSession
+};`;
    setDiff(sampleDiff);
    setRepoContext('A Node.js backend authentication service using Express, JSON Web Tokens, and a SQLite database.');
  };

  // Helper to count findings
  const getCount = (severity) => {
    if (!reviewResult) return 0;
    return reviewResult[severity]?.length || 0;
  };

  // Parse diff lines for interactive annotations
  const parseDiffLines = () => {
    if (!diff) return [];
    const lines = diff.split('\n');
    let currentLine = 0;
    let oldLine = 0;
    let newLine = 0;

    return lines.map((content, idx) => {
      let type = 'normal';
      let displayNum = '';

      if (content.startsWith('+++') || content.startsWith('---') || content.startsWith('diff') || content.startsWith('index')) {
        type = 'header';
      } else if (content.startsWith('@@')) {
        type = 'hunk';
        // Parse starting line numbers from hunk header: @@ -1,22 +1,38 @@
        const match = content.match(/@@ -(\d+),?\d* \+(\d+),?\d* @@/);
        if (match) {
          oldLine = parseInt(match[1], 10) - 1;
          newLine = parseInt(match[2], 10) - 1;
        }
      } else if (content.startsWith('-')) {
        type = 'deletion';
        oldLine++;
        displayNum = `-${oldLine}`;
      } else if (content.startsWith('+')) {
        type = 'addition';
        newLine++;
        currentLine = newLine;
        displayNum = `+${newLine}`;
      } else {
        oldLine++;
        newLine++;
        currentLine = newLine;
        displayNum = `${newLine}`;
      }

      // Gather any findings matching this exact line number
      const findingsAtLine = [];
      if (reviewResult && currentLine > 0 && (type === 'addition' || type === 'normal')) {
        ['blockers', 'suggestions', 'nitpicks'].forEach(severity => {
          reviewResult[severity]?.forEach(finding => {
            if (finding.line === currentLine) {
              findingsAtLine.push({ ...finding, severity });
            }
          });
        });
      }

      return {
        idx,
        content,
        type,
        lineNum: currentLine,
        displayNum,
        findings: findingsAtLine
      };
    });
  };

  const diffLines = parseDiffLines();

  return (
    <div className="min-h-screen bg-[#050814] text-slate-100 flex flex-col">
      {/* Background decoration */}
      <div className="absolute top-0 left-0 w-full h-[500px] bg-gradient-to-b from-sky-950/20 via-transparent to-transparent pointer-events-none z-0"></div>
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-indigo-900/10 rounded-full blur-3xl pointer-events-none"></div>

      {/* Header */}
      <header className="sticky top-0 z-50 glass border-b border-slate-800/80 px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-gradient-to-tr from-sky-500 to-indigo-600 rounded-xl shadow-lg shadow-sky-500/20">
            <Cpu className="w-6 h-6 text-white animate-pulse" />
          </div>
          <div>
            <h1 className="text-xl font-bold tracking-tight bg-gradient-to-r from-white via-slate-100 to-slate-400 bg-clip-text text-transparent flex items-center gap-2">
              AI Code Review Squad
            </h1>
            <p className="text-[10px] text-sky-400 font-semibold uppercase tracking-widest">Multi-Agent Engine</p>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <span className="hidden md:flex items-center gap-2 text-xs bg-slate-900/80 border border-slate-800 px-3 py-1.5 rounded-full text-slate-400">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping"></span>
            Agents Online: 4 Specialized + Orchestrator
          </span>
          <button 
            onClick={handleLoadSample} 
            className="text-xs text-sky-400 hover:text-sky-300 font-medium px-3.5 py-1.5 rounded-lg border border-sky-500/20 hover:border-sky-500/40 bg-sky-950/10 hover:bg-sky-950/30 transition-all"
          >
            Load Sample Diff
          </button>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 w-full max-w-7xl mx-auto px-6 py-8 z-10 flex flex-col gap-8">
        
        {/* Workspace Form Pane (Always visible on top/left depending on screen) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Input Form Column */}
          <section className="lg:col-span-5 flex flex-col gap-6">
            <div className="glass-card rounded-2xl p-6 flex flex-col gap-5">
              <div className="flex justify-between items-center border-b border-slate-800 pb-3">
                <h2 className="font-semibold text-slate-100 flex items-center gap-2 text-sm uppercase tracking-wider text-sky-400">
                  <Terminal className="w-4 h-4" /> Code Review Workbench
                </h2>
                {(diff || repoContext) && (
                  <button 
                    onClick={handleClear} 
                    className="text-slate-400 hover:text-rose-400 transition-colors flex items-center gap-1.5 text-xs font-medium"
                  >
                    <Trash2 className="w-3.5 h-3.5" /> Clear All
                  </button>
                )}
              </div>

              <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                {/* Repo Context */}
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="repoContext" className="text-xs font-semibold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
                    <Info className="w-3.5 h-3.5 text-slate-400" /> Repository Context (Optional)
                  </label>
                  <textarea
                    id="repoContext"
                    placeholder="Describe the stack, architecture, database or framework configurations (e.g. Node + Express + Sqlite)..."
                    value={repoContext}
                    onChange={(e) => setRepoContext(e.target.value)}
                    className="w-full bg-[#030610] border border-slate-800 focus:border-sky-500/50 rounded-xl px-4 py-2.5 text-sm text-slate-200 placeholder-slate-600 focus:outline-none transition-all resize-none h-20"
                  />
                </div>

                {/* Code Diff Paste */}
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="diff" className="text-xs font-semibold text-slate-400 uppercase tracking-wider flex items-center justify-between">
                    <span className="flex items-center gap-1.5">
                      <Code2 className="w-3.5 h-3.5 text-slate-400" /> Paste Git Diff
                    </span>
                    <span className="text-[10px] text-slate-600 font-normal">Git unified format</span>
                  </label>
                  <textarea
                    id="diff"
                    required
                    placeholder="Paste unified git diff here (e.g., outputs of 'git diff')..."
                    value={diff}
                    onChange={(e) => setDiff(e.target.value)}
                    className="w-full bg-[#030610] border border-slate-800 focus:border-sky-500/50 rounded-xl p-4 text-xs font-mono text-emerald-400 placeholder-slate-600 focus:outline-none transition-all h-80"
                  />
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={loading || !diff.trim()}
                  className={`w-full relative overflow-hidden group py-3.5 px-5 rounded-xl text-white font-semibold transition-all duration-300 ${
                    loading || !diff.trim()
                      ? 'bg-slate-800 border border-slate-700 text-slate-500 cursor-not-allowed'
                      : 'bg-gradient-to-r from-sky-500 to-indigo-600 hover:from-sky-400 hover:to-indigo-500 shadow-lg shadow-sky-500/10 hover:shadow-sky-400/20 scale-100 hover:scale-[1.01] active:scale-[0.99] cursor-pointer'
                  }`}
                >
                  {loading ? (
                    <span className="flex items-center justify-center gap-2 text-sm">
                      <Loader2 className="w-4 h-4 animate-spin text-white" />
                      {phases[loadingPhase]}
                    </span>
                  ) : (
                    <span className="flex items-center justify-center gap-2 text-sm tracking-wide">
                      Analyze Diff with AI Agents <ArrowRight className="w-4 h-4" />
                    </span>
                  )}
                </button>
              </form>
            </div>

            {/* AI Squad Status Monitor */}
            <div className="glass-card rounded-2xl p-6 flex flex-col gap-4">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 border-b border-slate-800 pb-2 flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-sky-400" /> Review Squad Status
              </h3>
              <div className="grid grid-cols-2 gap-3 text-xs">
                {[
                  { name: 'Security Specialist', role: 'OWASP & Credentials', active: loading && loadingPhase === 1 },
                  { name: 'Style Specialist', role: 'Linting & Readability', active: loading && loadingPhase === 2 },
                  { name: 'Coverage Specialist', role: 'Edge Cases & Asserts', active: loading && loadingPhase === 3 },
                  { name: 'Architect Specialist', role: 'Modularity & SOLID', active: loading && loadingPhase === 4 },
                ].map((agent, i) => (
                  <div 
                    key={i} 
                    className={`p-3 rounded-xl border transition-all ${
                      agent.active 
                        ? 'bg-sky-950/20 border-sky-500/40 shadow-sm shadow-sky-500/5' 
                        : 'bg-slate-900/40 border-slate-800/80'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-1.5">
                      <span className="font-semibold text-slate-200">{agent.name.split(' ')[0]} Agent</span>
                      <span className={`w-2 h-2 rounded-full ${agent.active ? 'bg-sky-400 animate-ping' : 'bg-slate-700'}`}></span>
                    </div>
                    <p className="text-[10px] text-slate-500">{agent.role}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Results Column */}
          <section className="lg:col-span-7 flex flex-col gap-6">
            {error && (
              <div className="p-4 rounded-xl border border-rose-500/20 bg-rose-950/20 text-rose-200 text-sm flex gap-3 items-start shadow-lg">
                <ShieldAlert className="w-5 h-5 text-rose-400 shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-bold text-rose-300">Analysis Error</h4>
                  <p className="mt-1 text-xs opacity-90">{error}</p>
                </div>
              </div>
            )}

            {!reviewResult && !loading && !error && (
              <div className="border border-dashed border-slate-800 rounded-2xl p-12 text-center flex flex-col items-center justify-center gap-4 bg-slate-950/20">
                <div className="p-4 bg-slate-900/60 rounded-full border border-slate-800 text-slate-500 mb-2">
                  <FileText className="w-8 h-8" />
                </div>
                <h3 className="font-bold text-slate-300">No Review Loaded</h3>
                <p className="text-xs text-slate-500 max-w-sm leading-relaxed">
                  Paste a git diff on the workbench and invoke the AI agents to begin a structured security, style, coverage, and design review.
                </p>
                <button 
                  onClick={handleLoadSample} 
                  className="mt-2 text-xs font-semibold text-sky-400 hover:text-sky-300 flex items-center gap-1 hover:underline"
                >
                  Try a demo review instead <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            )}

            {loading && (
              <div className="border border-slate-800 rounded-2xl p-16 flex flex-col items-center justify-center gap-5 bg-slate-950/40 backdrop-blur-sm min-h-[400px]">
                <div className="relative flex items-center justify-center">
                  <div className="w-16 h-16 border-4 border-sky-500/10 border-t-sky-500 rounded-full animate-spin"></div>
                  <Cpu className="w-6 h-6 text-sky-400 absolute" />
                </div>
                <div className="text-center">
                  <h3 className="font-bold text-slate-200 text-base">Squad Review in Progress...</h3>
                  <p className="text-xs text-sky-400 font-medium mt-1.5 animate-pulse">{phases[loadingPhase]}</p>
                  <p className="text-[10px] text-slate-500 mt-4 max-w-xs leading-relaxed mx-auto">
                    Concurrently invoking Security, Style, QA, and Architecture specialized agents. Merging and deduplicating results.
                  </p>
                </div>
              </div>
            )}

            {reviewResult && (
              <div className="flex flex-col gap-6">
                
                {/* Result Statistics Cards */}
                <div className="grid grid-cols-3 gap-4">
                  {[
                    { label: 'Blockers', count: getCount('blockers'), color: 'border-rose-500/30 text-rose-400 bg-rose-950/10', glow: 'shadow-rose-500/5', icon: Flame },
                    { label: 'Suggestions', count: getCount('suggestions'), color: 'border-amber-500/30 text-amber-400 bg-amber-950/10', glow: 'shadow-amber-500/5', icon: AlertTriangle },
                    { label: 'Nitpicks', count: getCount('nitpicks'), color: 'border-slate-700 text-slate-400 bg-slate-900/30', glow: 'shadow-slate-500/5', icon: HelpCircle },
                  ].map((stat, i) => (
                    <div 
                      key={i} 
                      className={`p-4 rounded-xl border flex flex-col gap-1.5 shadow-md ${stat.color} ${stat.glow}`}
                    >
                      <div className="flex justify-between items-center text-xs opacity-85">
                        <span>{stat.label}</span>
                        <stat.icon className="w-3.5 h-3.5" />
                      </div>
                      <span className="text-2xl font-black">{stat.count}</span>
                    </div>
                  ))}
                </div>

                {/* Tabs Selector */}
                <div className="flex bg-[#0b0f19] border border-slate-800 p-1 rounded-xl">
                  <button
                    onClick={() => setActiveTab('overview')}
                    className={`flex-1 py-2 px-3 rounded-lg text-xs font-semibold flex items-center justify-center gap-2 transition-all ${
                      activeTab === 'overview'
                        ? 'bg-slate-800 text-slate-100 shadow-sm'
                        : 'text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    <Layers className="w-3.5 h-3.5" /> Consolidated Overview
                  </button>
                  <button
                    onClick={() => setActiveTab('diff')}
                    className={`flex-1 py-2 px-3 rounded-lg text-xs font-semibold flex items-center justify-center gap-2 transition-all ${
                      activeTab === 'diff'
                        ? 'bg-slate-800 text-slate-100 shadow-sm'
                        : 'text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    <FileCode className="w-3.5 h-3.5" /> Annotated Diff View
                  </button>
                </div>

                {/* Tab: Overview */}
                {activeTab === 'overview' && (
                  <div className="flex flex-col gap-6">
                    {/* Summary Pane */}
                    <div className="glass-card rounded-2xl p-6 border border-slate-800/80">
                      <h3 className="text-sm font-bold uppercase tracking-wider text-slate-400 border-b border-slate-800 pb-2 mb-4 flex items-center gap-2">
                        <Sparkles className="w-4 h-4 text-sky-400" /> Lead Orchestrator Summary
                      </h3>
                      <MarkdownRenderer content={reviewResult.summary} />
                    </div>

                    {/* Consolidated Findings Lists */}
                    <div className="flex flex-col gap-4">
                      <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                        <CheckCircle2 className="w-4 h-4 text-emerald-500" /> Prioritized Findings
                      </h3>

                      <div className="flex flex-col gap-3">
                        {/* Render Blockers */}
                        {reviewResult.blockers?.map((f, i) => (
                          <div 
                            key={`blocker-${i}`} 
                            onClick={() => setSelectedFinding(f)}
                            className="p-4 rounded-xl border border-rose-500/20 bg-rose-950/5 hover:bg-rose-950/10 transition-colors cursor-pointer flex gap-3 items-start group"
                          >
                            <span className="px-2 py-0.5 rounded bg-rose-500/10 border border-rose-500/20 text-[9px] font-bold text-rose-400 uppercase tracking-widest shrink-0 mt-0.5">
                              Blocker
                            </span>
                            <div className="flex-1 min-w-0">
                              <p className="text-sm text-slate-200 font-medium leading-relaxed">{f.message}</p>
                              <div className="flex gap-4 mt-2 text-[10px] text-slate-500">
                                {f.line > 0 && <span className="font-mono text-rose-300">Line {f.line}</span>}
                                <span>Source: <strong className="text-slate-400">{f.source}</strong></span>
                              </div>
                            </div>
                          </div>
                        ))}

                        {/* Render Suggestions */}
                        {reviewResult.suggestions?.map((f, i) => (
                          <div 
                            key={`suggestion-${i}`}
                            onClick={() => setSelectedFinding(f)}
                            className="p-4 rounded-xl border border-amber-500/20 bg-amber-950/5 hover:bg-amber-950/10 transition-colors cursor-pointer flex gap-3 items-start group"
                          >
                            <span className="px-2 py-0.5 rounded bg-amber-500/10 border border-amber-500/20 text-[9px] font-bold text-amber-400 uppercase tracking-widest shrink-0 mt-0.5">
                              Suggestion
                            </span>
                            <div className="flex-1 min-w-0">
                              <p className="text-sm text-slate-200 font-medium leading-relaxed">{f.message}</p>
                              <div className="flex gap-4 mt-2 text-[10px] text-slate-500">
                                {f.line > 0 && <span className="font-mono text-amber-300">Line {f.line}</span>}
                                <span>Source: <strong className="text-slate-400">{f.source}</strong></span>
                              </div>
                            </div>
                          </div>
                        ))}

                        {/* Render Nitpicks */}
                        {reviewResult.nitpicks?.map((f, i) => (
                          <div 
                            key={`nitpick-${i}`}
                            onClick={() => setSelectedFinding(f)}
                            className="p-4 rounded-xl border border-slate-800 bg-slate-900/10 hover:bg-slate-900/30 transition-colors cursor-pointer flex gap-3 items-start group"
                          >
                            <span className="px-2 py-0.5 rounded bg-slate-800 border border-slate-700 text-[9px] font-bold text-slate-400 uppercase tracking-widest shrink-0 mt-0.5">
                              Nitpick
                            </span>
                            <div className="flex-1 min-w-0">
                              <p className="text-sm text-slate-300 leading-relaxed">{f.message}</p>
                              <div className="flex gap-4 mt-2 text-[10px] text-slate-500">
                                {f.line > 0 && <span className="font-mono text-slate-400">Line {f.line}</span>}
                                <span>Source: <strong className="text-slate-400">{f.source}</strong></span>
                              </div>
                            </div>
                          </div>
                        ))}

                        {getCount('blockers') === 0 && getCount('suggestions') === 0 && getCount('nitpicks') === 0 && (
                          <div className="p-8 text-center border border-slate-800 rounded-xl text-slate-500 text-xs">
                            No issues were detected in this review. Excellent job!
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                )}

                {/* Tab: Annotated Diff */}
                {activeTab === 'diff' && (
                  <div className="glass-card rounded-2xl overflow-hidden border border-slate-800">
                    <div className="bg-[#0b0f19] px-4 py-3 border-b border-slate-800 flex justify-between items-center text-xs text-slate-400">
                      <span className="font-semibold flex items-center gap-1.5"><FileCode className="w-3.5 h-3.5 text-sky-400" /> Unified Code Annotations</span>
                      <span>Hover findings or click overview tab to details</span>
                    </div>

                    <div className="overflow-x-auto max-h-[600px] overflow-y-auto">
                      <table className="w-full border-collapse font-mono text-xs text-left">
                        <tbody>
                          {diffLines.map((line, i) => {
                            let lineClass = 'text-slate-500 bg-slate-950/20';
                            let codeClass = 'text-slate-300';
                            
                            if (line.type === 'addition') {
                              lineClass = 'text-emerald-500 bg-emerald-950/20 border-r border-emerald-900/50';
                              codeClass = 'text-emerald-300 bg-emerald-950/10';
                            } else if (line.type === 'deletion') {
                              lineClass = 'text-rose-500 bg-rose-950/20 border-r border-rose-900/50';
                              codeClass = 'text-rose-300 bg-rose-950/10 line-through';
                            } else if (line.type === 'hunk') {
                              lineClass = 'text-slate-500 bg-slate-900/40';
                              codeClass = 'text-slate-400 bg-slate-900/20 font-bold';
                            } else if (line.type === 'header') {
                              lineClass = 'text-indigo-400 bg-indigo-950/20';
                              codeClass = 'text-indigo-300 bg-indigo-950/10 font-semibold';
                            }

                            return (
                              <React.Fragment key={i}>
                                <tr className="hover:bg-slate-900/30 group">
                                  {/* Line Number Column */}
                                  <td className={`w-12 text-right pr-3 select-none py-0.5 border-r border-slate-800/80 ${lineClass} font-semibold`}>
                                    {line.displayNum}
                                  </td>
                                  {/* Code Text Column */}
                                  <td className={`pl-4 whitespace-pre py-0.5 ${codeClass} flex-1`}>
                                    {line.content}
                                  </td>
                                </tr>
                                
                                {/* Inline findings if any */}
                                {line.findings && line.findings.length > 0 && (
                                  <tr>
                                    <td></td>
                                    <td className="p-3 bg-slate-950/40">
                                      <div className="flex flex-col gap-2">
                                        {line.findings.map((f, fIdx) => {
                                          let border = 'border-slate-800 bg-slate-900/80';
                                          let badge = 'bg-slate-800 text-slate-400 border-slate-700';
                                          
                                          if (f.severity === 'blocker') {
                                            border = 'border-rose-500/30 bg-rose-950/30 text-rose-200';
                                            badge = 'bg-rose-500/10 border-rose-500/30 text-rose-400';
                                          } else if (f.severity === 'suggestion') {
                                            border = 'border-amber-500/30 bg-amber-950/30 text-amber-200';
                                            badge = 'bg-amber-500/10 border-amber-500/30 text-amber-400';
                                          }

                                          return (
                                            <div 
                                              key={fIdx} 
                                              className={`p-3 rounded-lg border flex gap-3 items-start shadow ${border}`}
                                            >
                                              <span className={`px-1.5 py-0.5 rounded text-[8px] font-black uppercase tracking-wider shrink-0 mt-0.5 border ${badge}`}>
                                                {f.severity}
                                              </span>
                                              <div className="flex-1 text-xs">
                                                <p className="font-semibold text-slate-200">{f.message}</p>
                                                <p className="text-[10px] text-slate-500 mt-1">
                                                  Source: <strong className="text-slate-400">{f.source}</strong>
                                                </p>
                                              </div>
                                            </div>
                                          );
                                        })}
                                      </div>
                                    </td>
                                  </tr>
                                )}
                              </React.Fragment>
                            );
                          })}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}
              </div>
            )}
          </section>
        </div>
      </main>

      {/* Footer */}
      <footer className="mt-auto py-6 border-t border-slate-800/80 text-center text-xs text-slate-600 z-10 glass">
        <p>© 2026 AI Code Review Squad. Powered by Anthropic Claude & Gemini Agent Forge.</p>
      </footer>
    </div>
  );
}
