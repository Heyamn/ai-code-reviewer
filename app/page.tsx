"use client";

import { useCallback, useEffect, useState } from "react";
import CodeEditor from "@/components/CodeEditor";
import LanguageSelector from "@/components/LanguageSelector";
import ReviewHistory from "@/components/ReviewHistory";
import ReviewPanel from "@/components/ReviewPanel";
import { detectLanguage } from "@/lib/detectLanguage";
import { decodeSharePayload } from "@/lib/share";
import {
  deleteReview,
  loadReviewHistory,
  saveReview,
} from "@/lib/storage";
import type { Language, SavedReview } from "@/types/review";

const SAMPLE_CODE = `function getUserData(userId) {
  const query = "SELECT * FROM users WHERE id = " + userId;
  return db.execute(query);
}

async function fetchAllUsers() {
  const users = [];
  const total = await db.count("users");
  for (let i = 0; i < total; i++) {
    users.push(await getUserById(i));
  }
  return users;
}`;

export default function Home() {
  const [code, setCode] = useState(SAMPLE_CODE);
  const [language, setLanguage] = useState<Language>("javascript");
  const [review, setReview] = useState("");
  const [isStreaming, setStreaming] = useState(false);
  const [history, setHistory] = useState<SavedReview[]>([]);
  const [historyOpen, setHistoryOpen] = useState(false);
  const [error, setError] = useState("");

  const lineCount = code.split("\n").length;

  useEffect(() => {
    setHistory(loadReviewHistory());

    const params = new URLSearchParams(window.location.search);
    const shared = params.get("share");
    if (!shared) return;

    const payload = decodeSharePayload(shared);
    if (!payload) return;

    setCode(payload.code);
    setLanguage(payload.language as Language);
    if (payload.review) setReview(payload.review);
  }, []);

  const handleAutoDetect = useCallback(() => {
    setLanguage(detectLanguage(code));
  }, [code]);

  async function handleReview() {
    setReview("");
    setError("");
    setStreaming(true);

    try {
      const res = await fetch("/api/review", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ code, language }),
      });

      if (!res.ok) {
        const message = await res.text();
        throw new Error(message || "Review request failed");
      }

      const reader = res.body?.getReader();
      if (!reader) throw new Error("No response stream");

      const decoder = new TextDecoder();
      let fullReview = "";

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        const chunk = decoder.decode(value);
        fullReview += chunk;
        setReview((prev) => prev + chunk);
      }

      const saved: SavedReview = {
        id: crypto.randomUUID(),
        code,
        language,
        review: fullReview,
        timestamp: Date.now(),
      };
      setHistory(saveReview(saved));
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setStreaming(false);
    }
  }

  function handleLoadReview(item: SavedReview) {
    setCode(item.code);
    setLanguage(item.language as Language);
    setReview(item.review);
    setError("");
  }

  function handleDeleteReview(id: string) {
    setHistory(deleteReview(id));
  }

  const reviewStatus = isStreaming ? "Reviewing…" : review ? "Done" : "Ready";

  return (
    <div className="flex h-screen flex-col bg-[#0d1117] text-white">
      {/* Header */}
      <header className="flex h-12 shrink-0 items-center justify-between border-b border-[#21262d] px-4">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden>
            <path d="M3 1L3 14.5L7 10.5L10 17L12.2 16L9.2 9.5L15.5 9.5L3 1Z" fill="#3b82f6" />
          </svg>
          <span className="text-sm font-semibold tracking-tight">
            <span className="text-blue-400">AI Code</span>
            <span className="text-white"> Reviewer</span>
          </span>
        </div>

        {/* Controls */}
        <div className="flex items-center gap-2">
          <div className="relative">
            <button
              type="button"
              onClick={() => setHistoryOpen((o) => !o)}
              title="Review history"
              className="rounded px-2 py-1 text-xs text-gray-500 transition-colors hover:bg-[#21262d] hover:text-gray-300"
            >
              History {history.length > 0 && `(${history.length})`}
            </button>
            <ReviewHistory
              history={history}
              onLoad={handleLoadReview}
              onDelete={handleDeleteReview}
              isOpen={historyOpen}
              onClose={() => setHistoryOpen(false)}
            />
          </div>

          <LanguageSelector
            value={language}
            onChange={setLanguage}
            onAutoDetect={handleAutoDetect}
          />

          <button
            type="button"
            onClick={handleReview}
            disabled={isStreaming || !code.trim()}
            className="flex items-center gap-1.5 rounded bg-blue-600 px-3 py-1.5 text-sm font-medium transition-colors hover:bg-blue-500 disabled:opacity-50"
          >
            <svg width="10" height="10" viewBox="0 0 10 10" fill="currentColor" aria-hidden>
              <path d="M2 1.5L8.5 5L2 8.5V1.5Z" />
            </svg>
            {isStreaming ? "Reviewing…" : "Review Code"}
          </button>
        </div>
      </header>

      {/* Error bar */}
      {error && (
        <div className="shrink-0 border-b border-red-900/60 bg-red-950/40 px-4 py-2 text-xs text-red-400">
          {error}
        </div>
      )}

      {/* Main panels */}
      <div className="flex flex-1 overflow-hidden">
        {/* Editor panel */}
        <div className="flex w-1/2 flex-col border-r border-[#21262d]">
          <div className="flex h-8 shrink-0 items-center justify-between border-b border-[#21262d] px-4">
            <span className="text-[10px] font-semibold uppercase tracking-widest text-gray-500">
              Editor
            </span>
            <span className="text-[11px] text-gray-600">
              {lineCount} {lineCount === 1 ? "line" : "lines"}
            </span>
          </div>
          <div className="flex-1 overflow-hidden">
            <CodeEditor value={code} language={language} onChange={setCode} />
          </div>
        </div>

        {/* Review panel */}
        <div className="flex w-1/2 flex-col">
          <div className="flex h-8 shrink-0 items-center justify-between border-b border-[#21262d] px-4">
            <span className="text-[10px] font-semibold uppercase tracking-widest text-gray-500">
              AI Review
            </span>
            <span className="text-[11px] text-gray-600">{reviewStatus}</span>
          </div>
          <div className="flex-1 overflow-hidden">
            <ReviewPanel review={review} isStreaming={isStreaming} />
          </div>
        </div>
      </div>
    </div>
  );
}
