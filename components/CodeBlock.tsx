"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";
import { cn } from "@/lib/utils";

interface CodeBlockProps {
  children: string;
  language?: string;
  filename?: string;
  showLineNumbers?: boolean;
  highlightLines?: number[];
}

export function CodeBlock({
  children,
  language = "typescript",
  filename,
  showLineNumbers = false,
  highlightLines = [],
}: CodeBlockProps) {
  const [copied, setCopied] = useState(false);

  const copyToClipboard = async () => {
    await navigator.clipboard.writeText(children);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const lines = children.split("\n");

  return (
    <div className="group relative my-6">
      {(filename || language) && (
        <div className="flex items-center justify-between rounded-t-lg bg-slate-800 px-4 py-2 text-sm">
          <div className="flex items-center gap-2">
            {filename && <span className="text-slate-300">{filename}</span>}
            {language && (
              <span className="rounded bg-slate-700 px-2 py-0.5 text-xs text-slate-300">
                {language}
              </span>
            )}
          </div>
          <button
            onClick={copyToClipboard}
            className="flex items-center gap-1.5 rounded px-2 py-1 text-slate-400 transition-colors hover:bg-slate-700 hover:text-slate-200"
            aria-label="Copy code to clipboard"
          >
            {copied ? (
              <>
                <Check className="h-4 w-4" />
                <span className="text-xs">Copied!</span>
              </>
            ) : (
              <>
                <Copy className="h-4 w-4" />
                <span className="text-xs">Copy</span>
              </>
            )}
          </button>
        </div>
      )}
      <div className="relative">
        {!filename && !language && (
          <button
            onClick={copyToClipboard}
            className="absolute right-2 top-2 z-10 rounded bg-slate-700 p-2 text-slate-400 opacity-0 transition-opacity hover:bg-slate-600 hover:text-slate-200 group-hover:opacity-100"
            aria-label="Copy code to clipboard"
          >
            {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
          </button>
        )}
        <pre
          className={cn(
            "overflow-x-auto bg-slate-900 p-4 text-sm",
            filename || language ? "rounded-b-lg" : "rounded-lg"
          )}
        >
          <code className="font-mono text-slate-100">
            {showLineNumbers ? (
              <div className="table w-full">
                {lines.map((line, index) => (
                  <div
                    key={index}
                    className={cn(
                      "table-row",
                      highlightLines.includes(index + 1) && "bg-slate-800/50"
                    )}
                  >
                    <span className="table-cell select-none pr-4 text-right text-slate-500">
                      {index + 1}
                    </span>
                    <span className="table-cell">{line}</span>
                  </div>
                ))}
              </div>
            ) : (
              children
            )}
          </code>
        </pre>
      </div>
    </div>
  );
}
