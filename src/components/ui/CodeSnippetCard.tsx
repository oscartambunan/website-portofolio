'use client';

import { useState } from 'react';
import { Check, Copy, Terminal } from 'lucide-react';

interface CodeSnippetCardProps {
  title: string;
  language: string;
  code: string;
}

export default function CodeSnippetCard({
  title,
  language,
  code,
}: CodeSnippetCardProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="mt-5 rounded-xl border border-white/10 bg-[#0b101b] overflow-hidden shadow-lg">
      <div className="flex items-center justify-between gap-3 px-4 py-2.5 bg-white/[0.03] border-b border-white/[0.08]">
        <div className="flex items-center gap-2 min-w-0">
          <Terminal className="w-3.5 h-3.5 text-accent shrink-0" />
          <span className="text-xs font-medium text-slate-200 truncate">{title}</span>
          <span className="hidden sm:inline-block text-[10px] uppercase tracking-wider px-1.5 py-0.5 rounded bg-white/[0.06] text-slate-400">
            {language}
          </span>
        </div>

        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md border border-white/10 bg-white/[0.04] hover:bg-white/[0.10] text-[11px] font-medium text-slate-300 hover:text-white transition-colors cursor-pointer shrink-0"
          aria-label={`Copy ${title}`}
        >
          {copied ? (
            <>
              <Check className="w-3 h-3 text-emerald-400" />
              <span className="text-emerald-400">Disalin</span>
            </>
          ) : (
            <>
              <Copy className="w-3 h-3" />
              <span>Salin</span>
            </>
          )}
        </button>
      </div>

      <pre className="p-4 text-[11px] sm:text-xs leading-relaxed text-slate-300 overflow-x-auto custom-scrollbar">
        <code>{code}</code>
      </pre>
    </div>
  );
}
