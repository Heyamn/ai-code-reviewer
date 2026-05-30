import { LANGUAGES, type Language } from "@/types/review";

const HEURISTICS: { language: Language; patterns: RegExp[] }[] = [
  {
    language: "typescript",
    patterns: [
      /:\s*(string|number|boolean|void|unknown|any)\b/,
      /interface\s+\w+/,
      /type\s+\w+\s*=/,
      /<\w+>/,
    ],
  },
  {
    language: "python",
    patterns: [
      /^def\s+\w+/m,
      /^class\s+\w+.*:/m,
      /import\s+\w+/,
      /:\s*$/m,
      /print\s*\(/,
    ],
  },
  {
    language: "java",
    patterns: [
      /public\s+class\s+/,
      /System\.out\.println/,
      /private\s+\w+/,
      /public\s+static\s+void\s+main/,
    ],
  },
  {
    language: "go",
    patterns: [
      /^package\s+\w+/m,
      /func\s+\w+/,
      /fmt\.Println/,
      /:=/,
    ],
  },
  {
    language: "rust",
    patterns: [
      /^fn\s+\w+/m,
      /let\s+mut\s+/,
      /println!\(/,
      /impl\s+\w+/,
    ],
  },
  {
    language: "cpp",
    patterns: [
      /#include\s*</,
      /std::/,
      /cout\s<</,
      /int\s+main\s*\(/,
    ],
  },
  {
    language: "javascript",
    patterns: [
      /function\s+\w+/,
      /const\s+\w+\s*=/,
      /=>\s*\{/,
      /console\.log/,
    ],
  },
];

export function detectLanguage(code: string): Language {
  const scores = new Map<Language, number>();

  for (const { language, patterns } of HEURISTICS) {
    let score = 0;
    for (const pattern of patterns) {
      if (pattern.test(code)) score++;
    }
    if (score > 0) scores.set(language, score);
  }

  let best: Language = "javascript";
  let bestScore = 0;

  for (const [language, score] of scores) {
    if (score > bestScore) {
      best = language;
      bestScore = score;
    }
  }

  return LANGUAGES.includes(best) ? best : "javascript";
}
