"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  IconBulb,
  IconCode,
  IconBrain,
  IconChartBar,
  IconX,
  IconSparkles,
  IconLoader2,
} from "@tabler/icons-react";
import ReactMarkdown from "react-markdown";

interface AIAssistantProps {
  problemTitle: string;
  problemDescription: string;
  constraints: string;
  userCode: string;
  language: string;
}

type AIAction = "hint" | "review" | "explain" | "complexity";

export function AIAssistant({
  problemTitle,
  problemDescription,
  constraints,
  userCode,
  language,
}: AIAssistantProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [activeAction, setActiveAction] = useState<AIAction | null>(null);
  const [response, setResponse] = useState<string | null>(null);

  const actions = [
    {
      id: "hint" as AIAction,
      label: "Get Hint",
      icon: IconBulb,
      description: "Get a helpful hint without spoilers",
    },
    {
      id: "review" as AIAction,
      label: "Review Code",
      icon: IconCode,
      description: "Get feedback on your code",
    },
    {
      id: "explain" as AIAction,
      label: "Explain Approach",
      icon: IconBrain,
      description: "Learn the optimal approach",
    },
    {
      id: "complexity" as AIAction,
      label: "Analyze Complexity",
      icon: IconChartBar,
      description: "Get time & space analysis",
    },
  ];

  const handleAction = async (action: AIAction) => {
    setLoading(true);
    setActiveAction(action);
    setResponse(null);

    try {
      let endpoint = "";
      let body: Record<string, string> = {};

      switch (action) {
        case "hint":
          endpoint = "/api/ai/hint";
          body = { problemTitle, problemDescription, userCode, language };
          break;
        case "review":
          endpoint = "/api/ai/review";
          body = { problemTitle, problemDescription, userCode, language };
          break;
        case "explain":
          endpoint = "/api/ai/explain";
          body = { problemTitle, problemDescription, constraints };
          break;
        case "complexity":
          endpoint = "/api/ai/complexity";
          body = { userCode, language };
          break;
      }

      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });

      const data = await res.json();

      if (!res.ok) {
        setResponse(data.error || "Something went wrong");
        return;
      }

      setResponse(data.hint || data.review || data.explanation || data.analysis);
    } catch (error) {
      setResponse("Failed to get AI response. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {/* Floating AI Button */}
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 z-50 h-14 w-14 bg-[#800020] text-white rounded-full shadow-lg flex items-center justify-center hover:bg-[#9a1a3a] transition-colors"
      >
        <IconSparkles className="h-6 w-6" />
      </motion.button>

      {/* AI Panel */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 bg-black/20 z-50"
            />

            {/* Panel */}
            <motion.div
              initial={{ opacity: 0, x: 100 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 100 }}
              className="fixed right-0 top-0 h-full w-full max-w-md bg-white shadow-2xl z-50 flex flex-col"
            >
              {/* Header */}
              <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200">
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 bg-[#800020] rounded-lg flex items-center justify-center">
                    <IconSparkles className="h-5 w-5 text-white" />
                  </div>
                  <div>
                    <h2 className="font-semibold text-gray-900">AI Assistant</h2>
                    <p className="text-xs text-gray-500">Powered by Gemini</p>
                  </div>
                </div>
                <button
                  onClick={() => setIsOpen(false)}
                  className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  <IconX className="h-5 w-5 text-gray-500" />
                </button>
              </div>

              {/* Content */}
              <div className="flex-1 overflow-y-auto p-6">
                {/* Actions */}
                <div className="grid grid-cols-2 gap-3 mb-6">
                  {actions.map((action) => (
                    <button
                      key={action.id}
                      onClick={() => handleAction(action.id)}
                      disabled={loading}
                      className={`p-4 rounded-xl border-2 transition-all text-left ${
                        activeAction === action.id
                          ? "border-[#800020] bg-red-50"
                          : "border-gray-200 hover:border-gray-300"
                      } disabled:opacity-50 disabled:cursor-not-allowed`}
                    >
                      <action.icon className={`h-5 w-5 mb-2 ${
                        activeAction === action.id ? "text-[#800020]" : "text-gray-400"
                      }`} />
                      <div className="font-medium text-sm text-gray-900">
                        {action.label}
                      </div>
                      <div className="text-xs text-gray-500 mt-1">
                        {action.description}
                      </div>
                    </button>
                  ))}
                </div>

                {/* Response */}
                {loading && (
                  <div className="flex items-center justify-center py-12">
                    <IconLoader2 className="h-8 w-8 text-gray-400 animate-spin" />
                  </div>
                )}

                {response && !loading && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-gray-50 rounded-xl p-4 border border-gray-200"
                  >
                    <div className="prose prose-sm max-w-none prose-neutral">
                      <ReactMarkdown>{response}</ReactMarkdown>
                    </div>
                  </motion.div>
                )}

                {!response && !loading && (
                  <div className="text-center py-12 text-gray-400">
                    <IconSparkles className="h-12 w-12 mx-auto mb-3 opacity-50" />
                    <p className="text-sm">Select an action above to get AI assistance</p>
                  </div>
                )}
              </div>

              {/* Footer */}
              <div className="px-6 py-4 border-t border-gray-200 bg-gray-50">
                <p className="text-xs text-gray-500 text-center">
                  AI responses are generated and may not always be accurate. Use as a learning aid.
                </p>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
