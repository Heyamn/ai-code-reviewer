"use client";

import Editor from "@monaco-editor/react";

interface Props {
  value: string;
  language: string;
  onChange: (val: string) => void;
}

export default function CodeEditor({ value, language, onChange }: Props) {
  return (
    <Editor
      height="100%"
      language={language}
      value={value}
      onChange={(val) => onChange(val ?? "")}
      theme="vs-dark"
      options={{
        fontSize: 14,
        minimap: { enabled: false },
        scrollBeyondLastLine: false,
        padding: { top: 16 },
        fontFamily: "ui-monospace, 'JetBrains Mono', monospace",
      }}
    />
  );
}
