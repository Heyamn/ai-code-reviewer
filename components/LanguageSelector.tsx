import { LANGUAGES, type Language } from "@/types/review";

const LANGUAGE_LABELS: Record<Language, string> = {
  javascript: "JavaScript",
  typescript: "TypeScript",
  python: "Python",
  java: "Java",
  go: "Go",
  rust: "Rust",
  cpp: "C++",
};

interface Props {
  value: Language;
  onChange: (language: Language) => void;
  onAutoDetect: () => void;
}

export default function LanguageSelector({ value, onChange }: Props) {
  return (
    <div className="relative flex items-center">
      <select
        value={value}
        onChange={(e) => onChange(e.target.value as Language)}
        className="appearance-none rounded border border-[#30363d] bg-[#161b22] py-1.5 pl-3 pr-7 text-sm text-gray-200 transition-colors hover:border-[#3d4450] focus:outline-none"
      >
        {LANGUAGES.map((lang) => (
          <option key={lang} value={lang}>
            {LANGUAGE_LABELS[lang]}
          </option>
        ))}
      </select>
      {/* Chevron */}
      <svg
        className="pointer-events-none absolute right-2 text-gray-500"
        width="10"
        height="10"
        viewBox="0 0 10 10"
        fill="currentColor"
        aria-hidden
      >
        <path d="M2 3.5L5 6.5L8 3.5" stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </div>
  );
}
