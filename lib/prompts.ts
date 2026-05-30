export function buildReviewPrompt(code: string, language: string): string {
  return `You are a senior software engineer doing a thorough code review.

Analyze the following ${language} code and provide feedback in this exact structure:

## Summary
One paragraph overall assessment.

## Issues Found
For each issue use this format:
**[SEVERITY: Critical/High/Medium/Low]** Line ~N: Short title
- What's wrong
- Why it matters
- Suggested fix with code example

## Complexity Analysis
- Time complexity: O(?)
- Space complexity: O(?)
- Explanation of the bottleneck if any

## Security Concerns
List any security vulnerabilities (XSS, injection, auth issues, etc.)

## Quick Wins
3 small refactors that would immediately improve readability or performance.

## Overall Score
X/10 — one sentence verdict.

---
Code to review (${language}):
\`\`\`${language}
${code}
\`\`\``;
}
