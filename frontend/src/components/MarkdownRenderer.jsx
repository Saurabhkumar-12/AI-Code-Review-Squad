import { useState } from "react";
import { Copy, Check, FileCode } from "lucide-react";

export default function MarkdownRenderer({ content }) {
  if (!content) return null;

  // Split content by triple backticks to isolate code blocks
  const parts = content.split(/(```[\s\S]*?```|```[\s\S]*$)/g);

  return (
    <div className="markdown-body text-slate-300 text-sm space-y-4 leading-relaxed">
      {parts.map((part, index) => {
        const isCodeBlock = part.startsWith("```");
        
        if (isCodeBlock) {
          // Extract language and code content
          const lines = part.split("\n");
          // Remove opening backticks and capture language
          const firstLine = lines[0].replace("```", "").trim();
          const language = firstLine || "code";
          
          // Join the rest of the lines (excluding opening backticks and closing backticks if present)
          const lastLineIdx = lines.length - 1;
          const hasClosing = lines[lastLineIdx].endsWith("```");
          
          const codeContent = hasClosing
            ? lines.slice(1, lastLineIdx).join("\n")
            : lines.slice(1).join("\n").replace(/```$/, "");

          return <CodeBlock key={index} code={codeContent} language={language} />;
        } else {
          // Render plain text with basic markdown parsing (headers, lists, inline code)
          return <TextBlock key={index} text={part} />;
        }
      })}
    </div>
  );
}

function CodeBlock({ code, language }) {
  const [copied, setCopied] = useState(false);

  const copyToClipboard = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="my-4 rounded-xl border border-white/10 bg-[#090d1a] overflow-hidden shadow-lg">
      <div className="flex justify-between items-center px-4 py-2 border-b border-white/5 bg-slate-900/60 text-xs font-semibold text-slate-400 font-mono">
        <span className="flex items-center gap-1.5 uppercase tracking-wider text-cyan-400">
          <FileCode className="w-3.5 h-3.5" />
          {language}
        </span>
        <button
          onClick={copyToClipboard}
          className="flex items-center gap-1 hover:text-slate-200 transition px-2 py-1 rounded hover:bg-white/5"
        >
          {copied ? (
            <>
              <Check className="w-3 h-3 text-emerald-400" />
              <span className="text-emerald-400">Copied</span>
            </>
          ) : (
            <>
              <Copy className="w-3 h-3" />
              <span>Copy</span>
            </>
          )}
        </button>
      </div>
      <pre className="p-4 overflow-x-auto text-[13px] font-mono text-cyan-50/95 leading-relaxed bg-[#03060f]">
        <code>{code}</code>
      </pre>
    </div>
  );
}

function TextBlock({ text }) {
  if (!text) return null;

  // Split text by lines to parse lists and headers
  const lines = text.split("\n");

  return (
    <div className="space-y-2">
      {lines.map((line, idx) => {
        const trimmed = line.trim();
        if (!trimmed) return <div key={idx} className="h-2" />;

        // Header parsing
        if (trimmed.startsWith("### ")) {
          return (
            <h3 key={idx} className="text-base font-bold text-slate-100 mt-5 mb-2 flex items-center gap-2 border-b border-white/5 pb-1">
              <span className="w-1.5 h-3.5 rounded bg-cyan-400 inline-block"></span>
              {trimmed.replace("### ", "")}
            </h3>
          );
        }
        if (trimmed.startsWith("#### ")) {
          return (
            <h4 key={idx} className="text-sm font-bold text-slate-200 mt-4 mb-2">
              {trimmed.replace("#### ", "")}
            </h4>
          );
        }
        if (trimmed.startsWith("## ")) {
          return (
            <h2 key={idx} className="text-lg font-black text-white mt-6 mb-3 border-b border-white/10 pb-2">
              {trimmed.replace("## ", "")}
            </h2>
          );
        }
        if (trimmed.startsWith("# ")) {
          return (
            <h1 key={idx} className="text-2xl font-black text-white mt-6 mb-4">
              {trimmed.replace("# ", "")}
            </h1>
          );
        }

        // Bullet lists
        if (trimmed.startsWith("- ") || trimmed.startsWith("* ")) {
          const listText = trimmed.substring(2);
          return (
            <div key={idx} className="flex items-start gap-2 pl-4 py-0.5 text-slate-300">
              <span className="mt-2 w-1.5 h-1.5 rounded-full bg-cyan-400 shrink-0" />
              <span>{parseInlineMarkdown(listText)}</span>
            </div>
          );
        }

        // Standard paragraph
        return (
          <p key={idx} className="text-slate-300 leading-relaxed">
            {parseInlineMarkdown(line)}
          </p>
        );
      })}
    </div>
  );
}

// Basic inline markdown parsing for **bold** and `code` tags
function parseInlineMarkdown(text) {
  if (!text) return "";
  
  // Parse bold **text** and inline `code`
  const parts = text.split(/(\*\*.*?\*\*|`.*?`)/g);
  
  return parts.map((part, i) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return (
        <strong key={i} className="font-extrabold text-slate-100">
          {part.slice(2, -2)}
        </strong>
      );
    }
    if (part.startsWith("`") && part.endsWith("`")) {
      return (
        <code key={i} className="px-1.5 py-0.5 rounded bg-slate-900 border border-white/5 text-cyan-300 font-mono text-xs">
          {part.slice(1, -1)}
        </code>
      );
    }
    return part;
  });
}
