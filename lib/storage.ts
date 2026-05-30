import type { SavedReview } from "@/types/review";

const STORAGE_KEY = "ai-code-reviewer-history";
const API_KEY_STORAGE_KEY = "ai-code-reviewer-api-key";
const MAX_HISTORY = 20;

export function loadApiKey(): string {
  if (typeof window === "undefined") return "";

  return localStorage.getItem(API_KEY_STORAGE_KEY) ?? "";
}

export function saveApiKey(apiKey: string): void {
  if (typeof window === "undefined") return;

  if (apiKey.trim()) {
    localStorage.setItem(API_KEY_STORAGE_KEY, apiKey.trim());
  } else {
    localStorage.removeItem(API_KEY_STORAGE_KEY);
  }
}

export function loadReviewHistory(): SavedReview[] {
  if (typeof window === "undefined") return [];

  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    return JSON.parse(raw) as SavedReview[];
  } catch {
    return [];
  }
}

export function saveReview(review: SavedReview): SavedReview[] {
  const history = loadReviewHistory().filter((item) => item.id !== review.id);
  const updated = [review, ...history].slice(0, MAX_HISTORY);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  return updated;
}

export function deleteReview(id: string): SavedReview[] {
  const updated = loadReviewHistory().filter((item) => item.id !== id);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  return updated;
}
