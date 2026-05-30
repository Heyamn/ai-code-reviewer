"use client";

import { useState } from "react";
import type { Severity } from "@/types/review";

interface Props {
  severity: Severity;
  title: string;
}

const COLORS: Record<Severity, string> = {
  Critical: "bg-red-500/20 text-red-300 border-red-500/30",
  High: "bg-orange-500/20 text-orange-300 border-orange-500/30",
  Medium: "bg-yellow-500/20 text-yellow-300 border-yellow-500/30",
  Low: "bg-blue-500/20 text-blue-300 border-blue-500/30",
};

export default function ReviewCard({ severity, title }: Props) {
  return (
    <div className="my-2 flex items-start gap-2">
      <span
        className={`rounded border px-2 py-0.5 text-xs font-semibold ${COLORS[severity]}`}
      >
        {severity}
      </span>
      <span className="text-sm text-gray-200">{title}</span>
    </div>
  );
}

interface CopyButtonProps {
  text: string;
}

export function CopyButton({ text }: CopyButtonProps) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    await navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <button
      type="button"
      onClick={handleCopy}
      className="absolute right-2 top-2 rounded bg-gray-700 px-2 py-1 text-xs text-gray-300 transition-colors hover:bg-gray-600"
    >
      {copied ? "Copied!" : "Copy"}
    </button>
  );
}
