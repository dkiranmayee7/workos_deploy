export type Difficulty = 'EASY' | 'MEDIUM' | 'HARD';
export type Language = 'JAVASCRIPT' | 'PYTHON' | 'JAVA' | 'C' | 'CPP';
export type Status = 'ACCEPTED' | 'WRONG_ANSWER' | 'RUNTIME_ERROR' | 'TIME_LIMIT';

export interface Problem {
  id: string;
  title: string;
  slug: string;
  difficulty: Difficulty;
  description: string;
  examples: Example[];
  constraints: string | null;
  starterCode: StarterCode;
  testCases: TestCase[];
  tags: string[];
  acceptanceRate: number;
  submissions: number;
  createdAt: Date;
}

export interface Example {
  input: string;
  output: string;
  explanation?: string;
}

export interface StarterCode {
  javascript: string;
  python: string;
  java: string;
  c?: string;
  cpp?: string;
}

export interface TestCase {
  input: string;
  expectedOutput: string;
  isHidden: boolean;
}

export interface Submission {
  id: string;
  userId: string;
  problemId: string;
  code: string;
  language: Language;
  status: Status;
  runtime: number | null;
  memory: number | null;
  testCasesPassed: number;
  testCasesTotal: number;
  submittedAt: Date;
}

export interface ExecutionResult {
  success: boolean;
  status: Status;
  testCasesPassed: number;
  testCasesTotal: number;
  output?: string;
  error?: string;
  runtime?: number;
  memory?: number;
}
