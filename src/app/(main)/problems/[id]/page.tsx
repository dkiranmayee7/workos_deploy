"use client";
import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import {
  IconPlayerPlay,
  IconSend,
  IconCircleCheck,
  IconCircleX,
  IconClock,
  IconLoader2,
  IconChevronRight,
} from "@tabler/icons-react";
import { CodeEditor } from "@/components/problems/CodeEditor";
import { AIAssistant } from "@/components/problems/AIAssistant";
import { ResizablePanel } from "@/components/ui/ResizablePanel";
import ReactMarkdown from "react-markdown";
import toast from "react-hot-toast";

interface Problem {
  id: string;
  title: string;
  difficulty: string;
  description: string;
  examples: Array<{
    input: string;
    output: string;
    explanation?: string;
  }>;
  constraints: string;
  starterCode: {
    javascript: string;
    python: string;
    java: string;
    c?: string;
    cpp?: string;
  };
  testCases: Array<{
    input: string;
    expectedOutput: string | null;
    isHidden: boolean;
  }>;
  tags: string[];
}

export default function ProblemPage() {
  const params = useParams();
  const router = useRouter();
  const [problem, setProblem] = useState<Problem | null>(null);
  const [code, setCode] = useState("");
  const [language, setLanguage] = useState<"JAVASCRIPT" | "PYTHON" | "JAVA" | "C" | "CPP">("JAVASCRIPT");
  const [testResults, setTestResults] = useState<any[]>([]);
  const [isRunning, setIsRunning] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProblem();
  }, [params.id]);

  useEffect(() => {
    if (problem) {
      const starterCodeMap: Record<string, string> = {
        JAVASCRIPT: problem.starterCode.javascript,
        PYTHON: problem.starterCode.python,
        JAVA: problem.starterCode.java,
        C: problem.starterCode.c || "// Write your C code here\n#include <stdio.h>\n\nint main() {\n    return 0;\n}",
        CPP: problem.starterCode.cpp || "// Write your C++ code here\n#include <iostream>\nusing namespace std;\n\nint main() {\n    return 0;\n}",
      };
      setCode(starterCodeMap[language]);
    }
  }, [language, problem]);

  const fetchProblem = async () => {
    try {
      const res = await fetch(`/api/problems/${params.id}`);
      if (!res.ok) {
        toast.error("Problem not found");
        router.push("/problems");
        return;
      }
      const data = await res.json();
      setProblem(data);
      setCode(data.starterCode.javascript);
    } catch (error) {
      toast.error("Failed to load problem");
      router.push("/problems");
    } finally {
      setLoading(false);
    }
  };

  const handleRunCode = async () => {
    if (!problem) return;
    setIsRunning(true);
    setTestResults([]);
    try {
      const visibleTestCases = problem.testCases.filter((tc) => !tc.isHidden);
      const res = await fetch("/api/execute", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ code, language, testCases: visibleTestCases }),
      });
      const data = await res.json();
      if (!res.ok) {
        toast.error(data.error || "Execution failed");
        return;
      }
      setTestResults(data.results);
      if (data.success) {
        toast.success(`Passed ${data.testCasesPassed}/${data.testCasesTotal} test cases`);
      } else {
        toast.error(`Passed ${data.testCasesPassed}/${data.testCasesTotal} test cases`);
      }
    } catch (error) {
      toast.error("Failed to run code");
    } finally {
      setIsRunning(false);
    }
  };

  const handleSubmit = async () => {
    if (!problem) return;
    setIsSubmitting(true);
    try {
      const res = await fetch("/api/problems/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ problemId: problem.id, code, language }),
      });
      const data = await res.json();
      if (!res.ok) {
        toast.error(data.error || "Submission failed");
        return;
      }
      setTestResults(data.results);
      if (data.success) {
        toast.success("Accepted! All test cases passed!");
      } else {
        toast.error(`Failed: ${data.submission.testCasesPassed}/${data.submission.testCasesTotal} passed`);
      }
    } catch (error) {
      toast.error("Failed to submit code");
    } finally {
      setIsSubmitting(false);
    }
  };

  const getDifficultyStyle = (difficulty: string) => {
    switch (difficulty) {
      case "EASY": return "text-green-700 border-green-300 bg-green-50";
      case "MEDIUM": return "text-yellow-700 border-yellow-300 bg-yellow-50";
      case "HARD": return "text-red-700 border-red-300 bg-red-50";
      default: return "text-gray-600 border-gray-300 bg-gray-50";
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="h-16 w-16 rounded-full border-2 border-gray-200 border-t-[#800020] animate-spin" />
      </div>
    );
  }

  if (!problem) return null;

  const leftPanel = (
    <div className="h-full overflow-y-auto bg-white">
      <div className="p-6">
        <button
          onClick={() => router.push("/problems")}
          className="flex items-center gap-2 text-gray-500 hover:text-gray-900 transition-colors mb-6 group text-sm"
        >
          <IconChevronRight className="h-4 w-4 rotate-180 group-hover:-translate-x-1 transition-transform" />
          Back to Problems
        </button>
        <div className="mb-6">
          <div className="flex items-center gap-3 mb-3">
            <h1 className="text-2xl font-bold text-gray-900">{problem.title}</h1>
            <span className={`px-3 py-1 rounded-full text-xs font-medium border ${getDifficultyStyle(problem.difficulty)}`}>
              {problem.difficulty}
            </span>
          </div>
          <div className="flex flex-wrap gap-2">
            {problem.tags.map((tag) => (
              <span key={tag} className="px-3 py-1 text-xs bg-gray-100 text-gray-600 rounded-full border border-gray-200">
                {tag}
              </span>
            ))}
          </div>
        </div>
        <div className="mb-6">
          <h3 className="text-sm font-semibold mb-3 text-gray-500 uppercase tracking-wider">Description</h3>
          <div className="prose prose-sm max-w-none prose-p:text-gray-600 prose-strong:text-gray-900 prose-code:text-gray-800 prose-code:bg-gray-100 prose-code:px-1.5 prose-code:py-0.5 prose-code:rounded">
            <ReactMarkdown>{problem.description}</ReactMarkdown>
          </div>
        </div>
        <div className="mb-6">
          <h3 className="text-sm font-semibold mb-3 text-gray-500 uppercase tracking-wider">Examples</h3>
          {problem.examples.map((example, index) => (
            <div key={index} className="mb-4 rounded-xl border border-gray-200 bg-gray-50 overflow-hidden">
              <div className="p-4 space-y-3">
                <div>
                  <span className="text-xs font-medium text-gray-500 uppercase">Input</span>
                  <pre className="mt-1.5 p-3 bg-white rounded-lg text-sm overflow-x-auto font-mono text-gray-800 border border-gray-200">{example.input}</pre>
                </div>
                <div>
                  <span className="text-xs font-medium text-gray-500 uppercase">Output</span>
                  <pre className="mt-1.5 p-3 bg-white rounded-lg text-sm overflow-x-auto font-mono text-gray-800 border border-gray-200">{example.output}</pre>
                </div>
                {example.explanation && (
                  <div>
                    <span className="text-xs font-medium text-gray-500 uppercase">Explanation</span>
                    <p className="mt-1.5 text-sm text-gray-600">{example.explanation}</p>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
        {problem.constraints && (
          <div className="mb-6">
            <h3 className="text-sm font-semibold mb-3 text-gray-500 uppercase tracking-wider">Constraints</h3>
            <pre className="text-sm text-gray-600 whitespace-pre-wrap font-mono bg-gray-50 p-4 rounded-xl border border-gray-200">{problem.constraints}</pre>
          </div>
        )}
      </div>
    </div>
  );

  const rightPanel = (
    <div className="h-full flex flex-col bg-white">
      <div className="p-3 border-b border-gray-200 flex items-center gap-2 bg-gray-50 flex-shrink-0">
        {(["JAVASCRIPT", "PYTHON", "JAVA", "C", "CPP"] as const).map((lang) => (
          <button
            key={lang}
            onClick={() => setLanguage(lang)}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
              language === lang
                ? "bg-[#800020] text-white"
                : "bg-white text-gray-600 hover:bg-gray-100 border border-gray-200"
            }`}
          >
            {lang === "JAVASCRIPT" ? "JavaScript" : lang === "PYTHON" ? "Python" : lang === "JAVA" ? "Java" : lang === "C" ? "C" : "C++"}
          </button>
        ))}
      </div>
      <div className="flex-1 min-h-0">
        <CodeEditor code={code} onChange={(value) => setCode(value || "")} language={language} height="100%" />
      </div>
      <div className="p-3 border-t border-gray-200 bg-gray-50 flex gap-3 flex-shrink-0">
        <button
          onClick={handleRunCode}
          disabled={isRunning || isSubmitting}
          className="flex-1 py-2.5 px-4 rounded-lg text-sm font-medium transition-all flex items-center justify-center gap-2 bg-white text-gray-700 border border-gray-200 hover:bg-gray-100 disabled:opacity-50"
        >
          {isRunning ? <><IconLoader2 className="h-4 w-4 animate-spin" />Running...</> : <><IconPlayerPlay className="h-4 w-4" />Run Code</>}
        </button>
        <button
          onClick={handleSubmit}
          disabled={isRunning || isSubmitting}
          className="flex-1 py-2.5 px-4 rounded-lg text-sm font-medium transition-all flex items-center justify-center gap-2 bg-[#800020] text-white hover:bg-[#9a1a3a] disabled:opacity-50"
        >
          {isSubmitting ? <><IconLoader2 className="h-4 w-4 animate-spin" />Submitting...</> : <><IconSend className="h-4 w-4" />Submit</>}
        </button>
      </div>
      {testResults.length > 0 && (
        <div className="border-t border-gray-200 bg-gray-50 flex-shrink-0 max-h-64 overflow-y-auto">
          <div className="p-3 border-b border-gray-200">
            <h3 className="font-semibold text-gray-900 text-sm">Test Results</h3>
          </div>
          <div className="p-3 space-y-2">
            {testResults.map((result, index) => (
              <div key={index} className={`rounded-xl border p-3 ${result.passed ? "border-green-200 bg-green-50" : "border-red-200 bg-red-50"}`}>
                <div className="flex items-center gap-2 mb-2">
                  {result.passed ? <IconCircleCheck className="h-4 w-4 text-green-600" /> : <IconCircleX className="h-4 w-4 text-red-600" />}
                  <span className="font-medium text-sm text-gray-900">Test Case {index + 1} {result.isHidden && "(Hidden)"}</span>
                  {result.runtime !== undefined && (
                    <span className="text-xs text-gray-500 ml-auto flex items-center gap-1"><IconClock className="h-3 w-3" />{result.runtime}ms</span>
                  )}
                </div>
                {!result.isHidden && (
                  <div className="space-y-1.5 text-xs">
                    <div className="bg-white rounded-lg p-2 border border-gray-200">
                      <span className="font-medium text-gray-500">Input:</span>
                      <pre className="mt-0.5 text-gray-700 whitespace-pre-wrap break-all">{result.input || "N/A"}</pre>
                    </div>
                    <div className="bg-white rounded-lg p-2 border border-gray-200">
                      <span className="font-medium text-gray-500">Expected:</span>
                      <pre className="mt-0.5 text-gray-700 whitespace-pre-wrap break-all">{result.expectedOutput ?? "N/A"}</pre>
                    </div>
                    <div className="bg-white rounded-lg p-2 border border-gray-200">
                      <span className="font-medium text-gray-500">Got:</span>
                      <pre className={`mt-0.5 whitespace-pre-wrap break-all ${result.passed ? "text-green-700" : "text-red-700"}`}>
                        {result.actualOutput !== undefined && result.actualOutput !== null && result.actualOutput !== "" ? String(result.actualOutput) : "(empty)"}
                      </pre>
                    </div>
                  </div>
                )}
                {result.error && (
                  <div className="mt-2 p-2 bg-red-100 rounded-lg text-xs">
                    <span className="font-medium text-red-700">Error:</span>
                    <pre className="mt-0.5 text-red-600 whitespace-pre-wrap break-all">{result.error}</pre>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );

  return (
    <div className="h-[calc(100vh-64px)] bg-white">
      <ResizablePanel leftPanel={leftPanel} rightPanel={rightPanel} defaultLeftWidth={40} minLeftWidth={25} maxLeftWidth={60} />
      <AIAssistant problemTitle={problem.title} problemDescription={problem.description} constraints={problem.constraints} userCode={code} language={language} />
    </div>
  );
}
