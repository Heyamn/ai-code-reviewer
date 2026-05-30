"use client";

import ReviewCard, { CopyButton } from "@/components/ReviewCard";
import type { Severity } from "@/types/review";

interface Props {
  review: string;
  isStreaming: boolean;
}

type Block =
  | { type: "heading"; text: string }
  | { type: "severity"; severity: Severity; title: string }
  | { type: "bullet"; text: string }
  | { type: "code"; code: string }
  | { type: "text"; text: string }
  | { type: "spacer" };

function parseReview(review: string): Block[] {
  const blocks: Block[] = [];
  const lines = review.split("\n");
  let i = 0;

  while (i < lines.length) {
    const line = lines[i];

    if (line.startsWith("```")) {
      const codeLines: string[] = [];
      i++;
      while (i < lines.length && !lines[i].startsWith("```")) {
        codeLines.push(lines[i]);
        i++;
      }
      blocks.push({ type: "code", code: codeLines.join("\n") });
      i++;
      continue;
    }

    const severityMatch = line.match(
      /\*\*\[SEVERITY: (Critical|High|Medium|Low)\]\*\*/,
    );
    if (severityMatch) {
      blocks.push({
        type: "severity",
        severity: severityMatch[1] as Severity,
        title: line.replace(/\*\*\[SEVERITY:.*?\]\*\*/, "").trim(),
      });
      i++;
      continue;
    }

    if (line.startsWith("## ")) {
      blocks.push({ type: "heading", text: line.replace("## ", "") });
      i++;
      continue;
    }

    if (line.startsWith("- ")) {
      blocks.push({ type: "bullet", text: line });
      i++;
      continue;
    }

    if (line.trim() === "") {
      blocks.push({ type: "spacer" });
      i++;
      continue;
    }

    blocks.push({ type: "text", text: line });
    i++;
  }

  return blocks;
}

export default function ReviewPanel({ review, isStreaming }: Props) {
  const blocks = review ? parseReview(review) : [];

  return (
    <div className="h-full overflow-y-auto p-4">
      {isStreaming && (
        <div className="mb-4 flex items-center gap-2 text-xs text-blue-400">
          <div className="h-1.5 w-1.5 animate-pulse rounded-full bg-blue-400" />
          Reviewing your code…
        </div>
      )}

      {!review && !isStreaming && (
        <div className="flex h-full flex-col items-center justify-center gap-3 text-gray-600">
          <svg width="32" height="32" viewBox="0 0 18 18" fill="none" aria-hidden>
            <path d="M3 1L3 14.5L7 10.5L10 17L12.2 16L9.2 9.5L15.5 9.5L3 1Z" fill="currentColor" />
          </svg>
          <p className="max-w-[220px] text-center text-sm leading-relaxed">
            Paste your code in the editor and click{" "}
            <span className="text-gray-400">Review Code</span> to get
            AI-powered feedback instantly.
          </p>
        </div>
      )}

      <div className="font-mono">
        {blocks.map((block, index) => {
          switch (block.type) {
            case "heading":
              return (
                <h2
                  key={index}
                  className="mb-2 mt-6 text-base font-semibold text-white"
                >
                  {block.text}
                </h2>
              );
            case "severity":
              return (
                <ReviewCard
                  key={index}
                  severity={block.severity}
                  title={block.title}
                />
              );
            case "bullet":
              return (
                <p key={index} className="my-1 pl-4 text-sm text-gray-300">
                  {block.text}
                </p>
              );
            case "code":
              return (
                <div key={index} className="relative my-3">
                  <pre className="overflow-x-auto rounded-lg border border-gray-700 bg-gray-950 p-4 pr-16 text-xs text-green-300">
                    {block.code}
                  </pre>
                  <CopyButton text={block.code} />
                </div>
              );
            case "spacer":
              return <div key={index} className="h-2" />;
            case "text":
              return (
                <p
                  key={index}
                  className="my-1 text-sm leading-relaxed text-gray-300"
                >
                  {block.text}
                </p>
              );
          }
        })}
      </div>
    </div>
  );
}
