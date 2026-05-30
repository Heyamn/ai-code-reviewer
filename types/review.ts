export type Severity = "Critical" | "High" | "Medium" | "Low";

export interface SavedReview {
  id: string;
  code: string;
  language: string;
  review: string;
  timestamp: number;
}

export const LANGUAGES = [
  "javascript",
  "typescript",
  "python",
  "java",
  "go",
  "rust",
  "cpp",
] as const;

export type Language = (typeof LANGUAGES)[number];
