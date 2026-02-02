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
  const [language, setLanguage] = useState<"JAVASCRIPT" | "PYTHON" | "JAVA">("JAVASCRIPT");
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
        body: JSON.stringify({
          code,
          language,
          testCases: visibleTestCases,
        }),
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
        body: JSON.stringify({
          problemId: problem.id,
          code,
          language,
        }),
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
        toast.error(
          `Failed: ${data.submission.testCasesPassed}/${data.submission.testCasesTotal} passed`
        );
      }
    } catch (error) {
      toast.error("Failed to submit code");
    } finally {
      setIsSubmitting(false);
    }
  };

  const getDifficultyStyle = (difficulty: string) => {
    switch (difficulty) {
      case "EASY":
        return "text-emerald-400 border-emerald-400/30 bg-emerald-400/10";
      case "MEDIUM":
        return "text-amber-400 border-amber-400/30 bg-amber-400/10";
      case "HARD":
        return "text-red-400 border-red-400/30 bg-red-400/10";
      default:
        return "text-neutral-400 border-neutral-400/30 bg-neutral-400/10";
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="relative">
          <div className="h-16 w-16 rounded-full border-2 border-white/20 border-t-white animate-spin" />
        </div>
      </div>
    );
  }

  if (!problem) {
    return null;
  }

  // Left Panel - Problem Description (Dark Theme)
  const leftPanel = (
    <div className="h-full overflow-y-auto bg-neutral-950">
      <div className="p-6">
        {/* Back Button */}
        <button
          onClick={() => router.push("/problems")}
          className="flex items-center gap-2 text-neutral-500 hover:text-white transition-colors mb-6 group text-sm"
        >
          <IconChevronRight className="h-4 w-4 rotate-180 group-hover:-translate-x-1 transition-transform" />
          Back to Problems
        </button>

        {/* Title & Difficulty */}
        <div className="mb-6">
          <div className="flex items-center gap-3 mb-3">
            <h1 className="text-2xl font-bold text-white">{problem.title}</h1>
            <span className={`px-3 py-1 rounded-full text-xs font-medium border ${getDifficultyStyle(problem.difficulty)}`}>
              {problem.difficulty}
            </span>
          </div>
          <div className="flex flex-wrap gap-2">
            {problem.tags.map((tag) => (
              <span
                key={tag}
                className="px-3 py-1 text-xs bg-white/5 text-neutral-400 rounded-full border border-white/10"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* Description */}
        <div className="mb-6">
          <h3 className="text-sm font-semibold mb-3 text-neutral-400 uppercase tracking-wider">Description</h3>
          <div className="prose prose-invert prose-neutral max-w-none prose-p:text-neutral-300 prose-strong:text-white prose-code:text-white prose-code:bg-white/10 prose-code:px-1.5 prose-code:py-0.5 prose-code:rounded">
            <ReactMarkdown>{problem.description}</ReactMarkdown>
          </div>
        </div>

        {/* Examples */}
        <div className="mb-6">
          <h3 className="text-sm font-semibold mb-3 text-neutral-400 uppercase tracking-wider">Examples</h3>
          {problem.examples.map((example, index) => (
            <div key={index} className="mb-4 rounded-xl border border-white/10 bg-white/5 overflow-hidden">
              <div className="p-4 space-y-3">
                <div>
                  <span className="text-xs font-medium text-neutral-500 uppercase">Input</span>
                  <pre className="mt-1.5 p-3 bg-black/50 rounded-lg text-sm overflow-x-auto font-mono text-neutral-200 border border-white/5">
                    {example.input}
                  </pre>
                </div>
                <div>
                  <span className="text-xs font-medium text-neutral-500 uppercase">Output</span>
                  <pre className="mt-1.5 p-3 bg-black/50 rounded-lg text-sm overflow-x-auto font-mono text-neutral-200 border border-white/5">
                    {example.output}
                  </pre>
                </div>
                {example.explanation && (
                  <div>
                    <span className="text-xs font-medium text-neutral-500 uppercase">Explanation</span>
                    <p className="mt-1.5 text-sm text-neutral-400">{example.explanation}</p>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Constraints */}
        {problem.constraints && (
          <div className="mb-6">
            <h3 className="text-sm font-semibold mb-3 text-neutral-400 uppercase tracking-wider">Constraints</h3>
            <pre className="text-sm text-neutral-400 whitespace-pre-wrap font-mono bg-white/5 p-4 rounded-xl border border-white/10">
              {problem.constraints}
            </pre>
          </div>
        )}
      </div>
    </div>
  );

  // Right Panel - Code Editor & Results (Dark Theme)
  const rightPanel = (
    <div className="h-full flex flex-col bg-neutral-950">
      {/* Language Selector */}
      <div className="p-3 border-b border-white/10 flex items-center gap-2 bg-neutral-900 flex-shrink-0">
        {(["JAVASCRIPT", "PYTHON", "JAVA"] as const).map((lang) => (
          <button
            key={lang}
            onClick={() => setLanguage(lang)}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
              language === lang
                ? "bg-white text-black"
                : "bg-white/5 text-neutral-400 hover:bg-white/10 hover:text-white border border-white/10"
            }`}
          >
            {lang === "JAVASCRIPT" ? "JavaScript" : lang === "PYTHON" ? "Python" : "Java"}
          </button>
        ))}
      </div>

      {/* Editor */}
      <div className="flex-1 min-h-0">
        <CodeEditor
          code={code}
          onChange={(value) => setCode(value || "")}
          language={language}
          height="100%"
        />
      </div>

      {/* Action Buttons */}
      <div className="p-3 border-t border-white/10 bg-neutral-900 flex gap-3 flex-shrink-0">
        <button
          onClick={handleRunCode}
          disabled={isRunning || isSubmitting}
          className="flex-1 py-2.5 px-4 rounded-lg text-sm font-medium transition-all flex items-center justify-center gap-2 bg-white/5 text-white border border-white/10 hover:bg-white/10 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isRunning ? (
            <>
              <IconLoader2 className="h-4 w-4 animate-spin" />
              Running...
            </>
          ) : (
            <>
              <IconPlayerPlay className="h-4 w-4" />
              Run Code
            </>
          )}
        </button>
        <button
          onClick={handleSubmit}
          disabled={isRunning || isSubmitting}
          className="flex-1 py-2.5 px-4 rounded-lg text-sm font-medium transition-all flex items-center justify-center gap-2 bg-white text-black hover:bg-neutral-200 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isSubmitting ? (
            <>
              <IconLoader2 className="h-4 w-4 animate-spin" />
              Submitting...
            </>
          ) : (
            <>
              <IconSend className="h-4 w-4" />
              Submit
            </>
          )}
        </button>
      </div>

      {/* Test Results */}
      {testResults.length > 0 && (
        <div className="border-t border-white/10 bg-neutral-900 flex-shrink-0 max-h-64 overflow-y-auto">
          <div className="p-3 border-b border-white/10">
            <h3 className="font-semibold text-white text-sm">Test Results</h3>
          </div>
          <div className="p-3 space-y-2">
            {testResults.map((result, index) => (
              <div
                key={index}
                className={`rounded-xl border p-3 ${
                  result.passed
                    ? "border-emerald-500/30 bg-emerald-500/10"
                    : "border-red-500/30 bg-red-500/10"
                }`}
              >
                <div className="flex items-center gap-2 mb-2">
                  {result.passed ? (
                    <IconCircleCheck className="h-4 w-4 text-emerald-400" />
                  ) : (
                    <IconCircleX className="h-4 w-4 text-red-400" />
                  )}
                  <span className="font-medium text-sm text-white">
                    Test Case {index + 1} {result.isHidden && "(Hidden)"}
                  </span>
                  {result.runtime !== undefined && (
                    <span className="text-xs text-neutral-500 ml-auto flex items-center gap-1">
                      <IconClock className="h-3 w-3" />
                      {result.runtime}ms
                    </span>
                  )}
                </div>
                {!result.isHidden && (
                  <div className="space-y-1.5 text-xs">
                    <div className="bg-black/30 rounded-lg p-2">
                      <span className="font-medium text-neutral-500">Input:</span>
                      <pre className="mt-0.5 text-neutral-300 whitespace-pre-wrap break-all">{result.input || "N/A"}</pre>
                    </div>
                    <div className="bg-black/30 rounded-lg p-2">
                      <span className="font-medium text-neutral-500">Expected:</span>
                      <pre className="mt-0.5 text-neutral-300 whitespace-pre-wrap break-all">{result.expectedOutput ?? "N/A"}</pre>
                    </div>
                    <div className="bg-black/30 rounded-lg p-2">
                      <span className="font-medium text-neutral-500">Got:</span>
                      <pre className={`mt-0.5 whitespace-pre-wrap break-all ${result.passed ? "text-emerald-400" : "text-red-400"}`}>
                        {result.actualOutput !== undefined && result.actualOutput !== null && result.actualOutput !== ""
                          ? String(result.actualOutput)
                          : "(empty)"}
                      </pre>
                    </div>
                  </div>
                )}
                {result.error && (
                  <div className="mt-2 p-2 bg-red-500/20 rounded-lg text-xs">
                    <span className="font-medium text-red-400">Error:</span>
                    <pre className="mt-0.5 text-red-300 whitespace-pre-wrap break-all">{result.error}</pre>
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
    <div className="h-[calc(100vh-64px)] bg-black">
      <ResizablePanel
        leftPanel={leftPanel}
        rightPanel={rightPanel}
        defaultLeftWidth={40}
        minLeftWidth={25}
        maxLeftWidth={60}
      />

      {/* AI Assistant */}
      <AIAssistant
        problemTitle={problem.title}
        problemDescription={problem.description}
        constraints={problem.constraints}
        userCode={code}
        language={language}
      />
    </div>
  );
}
