"use client";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "motion/react";
import {
  IconBrain,
  IconCode,
  IconCheck,
  IconX,
  IconArrowRight,
  IconArrowLeft,
  IconLoader2,
  IconSparkles,
  IconTrophy,
  IconRocket,
} from "@tabler/icons-react";
import toast from "react-hot-toast";

interface AssessmentQuestion {
  id: number;
  title: string;
  description: string;
  difficulty: "easy" | "medium" | "hard";
  options: { id: string; code: string; isCorrect: boolean }[];
  explanation: string;
  points: number;
}

const assessmentQuestions: AssessmentQuestion[] = [
  {
    id: 1,
    title: "Basic Addition",
    description: "What will be the output of this code?",
    difficulty: "easy",
    options: [
      { id: "a", code: "function add(a, b) { return a + b; }\nconsole.log(add(2, 3));", isCorrect: false },
      { id: "b", code: "5", isCorrect: true },
      { id: "c", code: "23", isCorrect: false },
      { id: "d", code: "undefined", isCorrect: false },
    ],
    explanation: "The function adds 2 + 3 = 5",
    points: 10,
  },
  {
    id: 2,
    title: "Array Length",
    description: "What is the length of this array?\n\nconst arr = [1, 2, 3, 4, 5];",
    difficulty: "easy",
    options: [
      { id: "a", code: "4", isCorrect: false },
      { id: "b", code: "5", isCorrect: true },
      { id: "c", code: "6", isCorrect: false },
      { id: "d", code: "0", isCorrect: false },
    ],
    explanation: "The array has 5 elements, so arr.length = 5",
    points: 10,
  },
  {
    id: 3,
    title: "Loop Output",
    description: "What numbers will this loop print?\n\nfor (let i = 0; i < 3; i++) {\n  console.log(i);\n}",
    difficulty: "easy",
    options: [
      { id: "a", code: "1, 2, 3", isCorrect: false },
      { id: "b", code: "0, 1, 2", isCorrect: true },
      { id: "c", code: "0, 1, 2, 3", isCorrect: false },
      { id: "d", code: "1, 2", isCorrect: false },
    ],
    explanation: "Loop starts at 0 and runs while i < 3, printing 0, 1, 2",
    points: 10,
  },
  {
    id: 4,
    title: "String Manipulation",
    description: "What is the result?\n\n\"hello\".toUpperCase()",
    difficulty: "easy",
    options: [
      { id: "a", code: "\"hello\"", isCorrect: false },
      { id: "b", code: "\"HELLO\"", isCorrect: true },
      { id: "c", code: "\"Hello\"", isCorrect: false },
      { id: "d", code: "Error", isCorrect: false },
    ],
    explanation: "toUpperCase() converts all characters to uppercase",
    points: 10,
  },
  {
    id: 5,
    title: "Conditional Logic",
    description: "What will be logged?\n\nconst x = 10;\nif (x > 5) {\n  console.log(\"big\");\n} else {\n  console.log(\"small\");\n}",
    difficulty: "easy",
    options: [
      { id: "a", code: "\"big\"", isCorrect: true },
      { id: "b", code: "\"small\"", isCorrect: false },
      { id: "c", code: "undefined", isCorrect: false },
      { id: "d", code: "Error", isCorrect: false },
    ],
    explanation: "Since 10 > 5 is true, \"big\" is logged",
    points: 10,
  },
  {
    id: 6,
    title: "Array Method",
    description: "What does this return?\n\n[1, 2, 3].map(x => x * 2)",
    difficulty: "medium",
    options: [
      { id: "a", code: "[1, 2, 3]", isCorrect: false },
      { id: "b", code: "[2, 4, 6]", isCorrect: true },
      { id: "c", code: "6", isCorrect: false },
      { id: "d", code: "[1, 4, 9]", isCorrect: false },
    ],
    explanation: "map() multiplies each element by 2: [2, 4, 6]",
    points: 15,
  },
  {
    id: 7,
    title: "Object Access",
    description: "What is logged?\n\nconst obj = { name: \"Alice\", age: 25 };\nconsole.log(obj.name);",
    difficulty: "easy",
    options: [
      { id: "a", code: "\"name\"", isCorrect: false },
      { id: "b", code: "\"Alice\"", isCorrect: true },
      { id: "c", code: "undefined", isCorrect: false },
      { id: "d", code: "{ name: \"Alice\" }", isCorrect: false },
    ],
    explanation: "obj.name accesses the value \"Alice\"",
    points: 10,
  },
  {
    id: 8,
    title: "Filter Array",
    description: "What is the result?\n\n[1, 2, 3, 4, 5].filter(x => x > 3)",
    difficulty: "medium",
    options: [
      { id: "a", code: "[4, 5]", isCorrect: true },
      { id: "b", code: "[1, 2, 3]", isCorrect: false },
      { id: "c", code: "[3, 4, 5]", isCorrect: false },
      { id: "d", code: "2", isCorrect: false },
    ],
    explanation: "filter() keeps elements where x > 3: [4, 5]",
    points: 15,
  },
  {
    id: 9,
    title: "Reduce Sum",
    description: "What does this return?\n\n[1, 2, 3].reduce((sum, x) => sum + x, 0)",
    difficulty: "medium",
    options: [
      { id: "a", code: "[1, 2, 3]", isCorrect: false },
      { id: "b", code: "6", isCorrect: true },
      { id: "c", code: "0", isCorrect: false },
      { id: "d", code: "3", isCorrect: false },
    ],
    explanation: "reduce() adds all elements: 0 + 1 + 2 + 3 = 6",
    points: 15,
  },
  {
    id: 10,
    title: "Time Complexity",
    description: "What is the time complexity of a nested loop iterating over an array of n elements twice?",
    difficulty: "hard",
    options: [
      { id: "a", code: "O(n)", isCorrect: false },
      { id: "b", code: "O(n^2)", isCorrect: true },
      { id: "c", code: "O(log n)", isCorrect: false },
      { id: "d", code: "O(2n)", isCorrect: false },
    ],
    explanation: "Nested loops over n elements = n * n = O(n^2)",
    points: 20,
  },
];

export default function AssessmentPage() {
  const router = useRouter();
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [showExplanation, setShowExplanation] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [assessmentComplete, setAssessmentComplete] = useState(false);
  const [result, setResult] = useState<{
    score: number;
    total: number;
    level: string;
    message: string;
  } | null>(null);
  const [hasExistingAssessment, setHasExistingAssessment] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    checkExistingAssessment();
  }, []);

  const checkExistingAssessment = async () => {
    try {
      const res = await fetch("/api/auth/me");
      if (res.ok) {
        const data = await res.json();
        if (data.user?.skillLevel) {
          setHasExistingAssessment(true);
          setResult({
            score: data.user.assessmentScore || 0,
            total: 125,
            level: data.user.skillLevel,
            message: getSkillMessage(data.user.skillLevel),
          });
          setAssessmentComplete(true);
        }
      }
    } catch (error) {
      console.error("Failed to check assessment:", error);
    } finally {
      setLoading(false);
    }
  };

  const getSkillMessage = (level: string) => {
    switch (level) {
      case "BEGINNER":
        return "You're starting your coding journey. Practice with our beginner problems!";
      case "INTERMEDIATE":
        return "You have a solid foundation. Challenge yourself with medium problems!";
      case "ADVANCED":
        return "Great skills! You're ready for harder challenges.";
      case "EXPERT":
        return "Excellent! You have strong problem-solving skills.";
      default:
        return "Keep practicing to improve!";
    }
  };

  const question = assessmentQuestions[currentQuestion];
  const totalQuestions = assessmentQuestions.length;
  const progress = ((currentQuestion + 1) / totalQuestions) * 100;

  const handleAnswer = (optionId: string) => {
    if (showExplanation) return;
    setAnswers({ ...answers, [question.id]: optionId });
  };

  const handleNext = () => {
    if (!answers[question.id]) {
      toast.error("Please select an answer");
      return;
    }
    setShowExplanation(true);
  };

  const proceedToNext = () => {
    setShowExplanation(false);
    if (currentQuestion < totalQuestions - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      submitAssessment();
    }
  };

  const submitAssessment = async () => {
    setIsSubmitting(true);
    try {
      let score = 0;
      assessmentQuestions.forEach((q) => {
        const userAnswer = answers[q.id];
        const correctOption = q.options.find((o) => o.isCorrect);
        if (userAnswer === correctOption?.id) {
          score += q.points;
        }
      });

      const res = await fetch("/api/assessment/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ score, answers }),
      });

      const data = await res.json();

      if (res.ok) {
        setResult({
          score,
          total: 125,
          level: data.skillLevel,
          message: getSkillMessage(data.skillLevel),
        });
        setAssessmentComplete(true);
        toast.success("Assessment completed!");
      } else {
        toast.error(data.error || "Failed to submit assessment");
      }
    } catch (error) {
      toast.error("Something went wrong");
    } finally {
      setIsSubmitting(false);
    }
  };

  const retakeAssessment = () => {
    setCurrentQuestion(0);
    setAnswers({});
    setShowExplanation(false);
    setAssessmentComplete(false);
    setResult(null);
    setHasExistingAssessment(false);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="h-16 w-16 rounded-full border-2 border-gray-200 border-t-[#800020] animate-spin" />
      </div>
    );
  }

  if (assessmentComplete && result) {
    return (
      <div className="min-h-screen bg-white">
        <div className="fixed inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-gray-100 rounded-full blur-3xl" />
          <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-gray-50 rounded-full blur-3xl" />
        </div>

        <div className="relative container mx-auto px-4 py-16 max-w-2xl">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center"
          >
            <div className="h-24 w-24 bg-gradient-to-br from-[#800020] to-[#a02040] rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg">
              <IconTrophy className="h-12 w-12 text-white" />
            </div>

            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              Assessment Complete!
            </h1>
            <p className="text-gray-500 mb-8">
              {hasExistingAssessment ? "Your skill level" : "Here's your result"}
            </p>

            <div className="bg-white rounded-2xl border border-gray-200 p-8 shadow-sm mb-8">
              <div className="text-5xl font-bold text-[#800020] mb-2">
                {result.score}/{result.total}
              </div>
              <div className="text-gray-500 mb-6">Points Scored</div>

              <div className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-[#800020] to-[#a02040] rounded-full text-white font-semibold text-lg mb-4">
                <IconSparkles className="h-5 w-5" />
                {result.level.replace("_", " ")}
              </div>

              <p className="text-gray-600 max-w-md mx-auto">{result.message}</p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={() => router.push("/problems")}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-[#800020] text-white rounded-lg font-medium hover:bg-[#9a1a3a] transition-colors"
              >
                <IconRocket className="h-5 w-5" />
                Start Practicing
              </button>
              <button
                onClick={retakeAssessment}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-gray-100 text-gray-700 rounded-lg font-medium hover:bg-gray-200 transition-colors"
              >
                <IconBrain className="h-5 w-5" />
                Retake Assessment
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-gray-100 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-gray-50 rounded-full blur-3xl" />
      </div>

      <div className="relative container mx-auto px-4 py-8 max-w-3xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <div className="flex items-center gap-3 mb-4">
            <div className="h-10 w-10 bg-[#800020] rounded-lg flex items-center justify-center">
              <IconBrain className="h-5 w-5 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Skill Assessment</h1>
              <p className="text-gray-500 text-sm">
                Let's find out your current coding level
              </p>
            </div>
          </div>

          {/* Progress Bar */}
          <div className="bg-gray-200 rounded-full h-2 overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              className="h-full bg-[#800020] rounded-full"
              transition={{ duration: 0.3 }}
            />
          </div>
          <div className="flex justify-between mt-2 text-sm text-gray-500">
            <span>Question {currentQuestion + 1} of {totalQuestions}</span>
            <span>{Math.round(progress)}% complete</span>
          </div>
        </motion.div>

        {/* Question Card */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentQuestion}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden"
          >
            {/* Question Header */}
            <div className="px-6 py-4 border-b border-gray-100 bg-gray-50">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-gray-500">
                  {question.title}
                </span>
                <span
                  className={`px-2.5 py-1 rounded-full text-xs font-medium ${
                    question.difficulty === "easy"
                      ? "bg-green-100 text-green-700"
                      : question.difficulty === "medium"
                      ? "bg-yellow-100 text-yellow-700"
                      : "bg-red-100 text-red-700"
                  }`}
                >
                  {question.difficulty} ({question.points} pts)
                </span>
              </div>
            </div>

            {/* Question Content */}
            <div className="p-6">
              <pre className="text-gray-900 font-mono text-sm bg-gray-50 rounded-lg p-4 mb-6 whitespace-pre-wrap">
                {question.description}
              </pre>

              {/* Options */}
              <div className="space-y-3">
                {question.options.map((option) => {
                  const isSelected = answers[question.id] === option.id;
                  const showResult = showExplanation;
                  const isCorrect = option.isCorrect;

                  return (
                    <button
                      key={option.id}
                      onClick={() => handleAnswer(option.id)}
                      disabled={showExplanation}
                      className={`w-full p-4 rounded-xl border-2 text-left transition-all ${
                        showResult
                          ? isCorrect
                            ? "border-green-500 bg-green-50"
                            : isSelected
                            ? "border-red-500 bg-red-50"
                            : "border-gray-200 bg-gray-50 opacity-50"
                          : isSelected
                          ? "border-[#800020] bg-red-50"
                          : "border-gray-200 hover:border-gray-300 hover:bg-gray-50"
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div
                          className={`h-8 w-8 rounded-full flex items-center justify-center font-medium ${
                            showResult
                              ? isCorrect
                                ? "bg-green-500 text-white"
                                : isSelected
                                ? "bg-red-500 text-white"
                                : "bg-gray-200 text-gray-500"
                              : isSelected
                              ? "bg-[#800020] text-white"
                              : "bg-gray-200 text-gray-600"
                          }`}
                        >
                          {showResult ? (
                            isCorrect ? (
                              <IconCheck className="h-4 w-4" />
                            ) : isSelected ? (
                              <IconX className="h-4 w-4" />
                            ) : (
                              option.id.toUpperCase()
                            )
                          ) : (
                            option.id.toUpperCase()
                          )}
                        </div>
                        <code className="text-sm text-gray-800">{option.code}</code>
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Explanation */}
              <AnimatePresence>
                {showExplanation && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-xl"
                  >
                    <div className="flex items-start gap-3">
                      <IconCode className="h-5 w-5 text-blue-600 mt-0.5" />
                      <div>
                        <p className="font-medium text-blue-900 mb-1">Explanation</p>
                        <p className="text-blue-700 text-sm">{question.explanation}</p>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Actions */}
            <div className="px-6 py-4 border-t border-gray-100 bg-gray-50 flex justify-between">
              <button
                onClick={() => {
                  if (currentQuestion > 0 && !showExplanation) {
                    setCurrentQuestion(currentQuestion - 1);
                  }
                }}
                disabled={currentQuestion === 0 || showExplanation}
                className="inline-flex items-center gap-2 px-4 py-2 text-gray-600 hover:text-gray-900 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <IconArrowLeft className="h-4 w-4" />
                Previous
              </button>

              {showExplanation ? (
                <button
                  onClick={proceedToNext}
                  disabled={isSubmitting}
                  className="inline-flex items-center gap-2 px-6 py-2.5 bg-[#800020] text-white rounded-lg font-medium hover:bg-[#9a1a3a] transition-colors disabled:opacity-50"
                >
                  {isSubmitting ? (
                    <>
                      <IconLoader2 className="h-4 w-4 animate-spin" />
                      Submitting...
                    </>
                  ) : currentQuestion === totalQuestions - 1 ? (
                    <>
                      See Results
                      <IconTrophy className="h-4 w-4" />
                    </>
                  ) : (
                    <>
                      Next Question
                      <IconArrowRight className="h-4 w-4" />
                    </>
                  )}
                </button>
              ) : (
                <button
                  onClick={handleNext}
                  disabled={!answers[question.id]}
                  className="inline-flex items-center gap-2 px-6 py-2.5 bg-[#800020] text-white rounded-lg font-medium hover:bg-[#9a1a3a] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Check Answer
                  <IconCheck className="h-4 w-4" />
                </button>
              )}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
