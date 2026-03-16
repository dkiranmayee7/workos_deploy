"use client";
import { Editor } from "@monaco-editor/react";
import { useTheme } from "next-themes";

interface CodeEditorProps {
  code: string;
  onChange: (value: string | undefined) => void;
  language: string;
  height?: string;
}

export function CodeEditor({ code, onChange, language, height = "500px" }: CodeEditorProps) {
  const languageMap: Record<string, string> = {
    JAVASCRIPT: "javascript",
    PYTHON: "python",
    JAVA: "java",
    C: "c",
    CPP: "cpp",
  };

  return (
    <div className="h-full w-full min-h-[400px]">
      <Editor
        height={height}
        width="100%"
        language={languageMap[language] || "javascript"}
        value={code}
        onChange={onChange}
        theme="vs-dark"
        options={{
          minimap: { enabled: false },
          fontSize: 14,
          lineNumbers: "on",
          scrollBeyondLastLine: false,
          automaticLayout: true,
          tabSize: 2,
          wordWrap: "on",
          padding: { top: 16, bottom: 16 },
        }}
        loading={
          <div className="flex items-center justify-center h-full bg-gray-100">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[#800020]"></div>
          </div>
        }
      />
    </div>
  );
}
