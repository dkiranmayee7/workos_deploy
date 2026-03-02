const JUDGE0_API_URL = process.env.JUDGE0_API_URL || 'http://localhost:2358';

interface Judge0SubmissionRequest {
  source_code: string;
  language_id: number;
  stdin?: string;
  expected_output?: string;
  cpu_time_limit?: number;
  memory_limit?: number;
}

interface Judge0SubmissionResponse {
  token: string;
}

interface Judge0ResultResponse {
  stdout: string | null;
  stderr: string | null;
  compile_output: string | null;
  message: string | null;
  status: {
    id: number;
    description: string;
  };
  time: string | null;
  memory: number | null;
}

// Judge0 language IDs
const languageMap: Record<string, number> = {
  JAVASCRIPT: 63, // JavaScript (Node.js 12.14.0)
  PYTHON: 71,     // Python (3.8.1)
  JAVA: 62,       // Java (OpenJDK 13.0.1)
  CPP: 54,        // C++ (GCC 9.2.0)
  C: 50,          // C (GCC 9.2.0)
  TYPESCRIPT: 74, // TypeScript (3.7.4)
  GO: 60,         // Go (1.13.5)
  RUST: 73,       // Rust (1.40.0)
  RUBY: 72,       // Ruby (2.7.0)
  PHP: 68,        // PHP (7.4.1)
  CSHARP: 51,     // C# (Mono 6.6.0.161)
  KOTLIN: 78,     // Kotlin (1.3.70)
  SWIFT: 83,      // Swift (5.2.3)
};

// Extract the function name from the code
function extractFunctionName(code: string, language: string): string | null {
  let match;

  if (language === 'JAVASCRIPT' || language === 'TYPESCRIPT') {
    match = code.match(/(?:function\s+(\w+)|(?:var|let|const)\s+(\w+)\s*=\s*(?:function|\([^)]*\)\s*=>))/);
    return match ? (match[1] || match[2]) : null;
  } else if (language === 'PYTHON') {
    match = code.match(/def\s+(\w+)\s*\(/);
    return match ? match[1] : null;
  } else if (language === 'JAVA') {
    match = code.match(/public\s+\S+\s+(\w+)\s*\(/);
    return match ? match[1] : null;
  } else if (language === 'CPP' || language === 'C') {
    match = code.match(/(?:int|void|string|bool|double|float|char)\s+(\w+)\s*\(/);
    return match ? match[1] : null;
  } else if (language === 'GO') {
    match = code.match(/func\s+(\w+)\s*\(/);
    return match ? match[1] : null;
  }

  return null;
}

// Wrap code to call function and print result
function wrapCode(code: string, language: string, input: string): string {
  const funcName = extractFunctionName(code, language);

  if (!funcName) {
    return code;
  }

  const inputLines = input.split('\n').filter(line => line.trim());

  if (language === 'JAVASCRIPT' || language === 'TYPESCRIPT') {
    const args = inputLines.map(line => {
      try {
        JSON.parse(line);
        return line;
      } catch {
        return `"${line}"`;
      }
    }).join(', ');

    return `${code}

// Auto-generated test runner
const result = ${funcName}(${args});
console.log(JSON.stringify(result));`;
  } else if (language === 'PYTHON') {
    const args = inputLines.map(line => line).join(', ');

    return `import json

${code}

# Auto-generated test runner
result = ${funcName}(${args})
if isinstance(result, bool):
    print(str(result).lower())
elif result is None:
    print("null")
else:
    print(json.dumps(result))`;
  } else if (language === 'JAVA') {
    return code;
  }

  return code;
}

// Poll for submission result
async function pollForResult(token: string, maxAttempts: number = 20): Promise<Judge0ResultResponse> {
  for (let i = 0; i < maxAttempts; i++) {
    const response = await fetch(
      `${JUDGE0_API_URL}/submissions/${token}?base64_encoded=false&fields=stdout,stderr,compile_output,message,status,time,memory`
    );

    if (!response.ok) {
      throw new Error(`Judge0 API error: ${response.statusText}`);
    }

    const result: Judge0ResultResponse = await response.json();

    // Status IDs: 1 = In Queue, 2 = Processing
    if (result.status.id > 2) {
      return result;
    }

    // Wait before polling again
    await new Promise(resolve => setTimeout(resolve, 100));
  }

  throw new Error('Execution timed out waiting for result');
}

export async function executeCode(
  code: string,
  language: string,
  input: string = ''
): Promise<{ success: boolean; output: string; error?: string; runtime?: number; memory?: number }> {
  try {
    const languageId = languageMap[language];
    if (!languageId) {
      throw new Error(`Unsupported language: ${language}`);
    }

    const wrappedCode = wrapCode(code, language, input);

    const requestBody: Judge0SubmissionRequest = {
      source_code: wrappedCode,
      language_id: languageId,
      stdin: '',
      cpu_time_limit: 5,
      memory_limit: 128000,
    };

    const startTime = Date.now();

    const submitResponse = await fetch(`${JUDGE0_API_URL}/submissions?base64_encoded=false&wait=false`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(requestBody),
    });

    if (!submitResponse.ok) {
      const errorText = await submitResponse.text();
      throw new Error(`Judge0 API error: ${submitResponse.statusText} - ${errorText}`);
    }

    const submitResult: Judge0SubmissionResponse = await submitResponse.json();
    const result = await pollForResult(submitResult.token);
    const runtime = Date.now() - startTime;

    // Judge0 Status IDs:
    // 3 = Accepted
    // 4 = Wrong Answer
    // 5 = Time Limit Exceeded
    // 6 = Compilation Error
    // 7-12 = Runtime Errors
    // 13 = Internal Error
    // 14 = Exec Format Error

    if (result.status.id === 6) {
      // Compilation error
      return {
        success: false,
        output: '',
        error: result.compile_output || 'Compilation failed',
        runtime,
        memory: result.memory || undefined,
      };
    }

    if (result.status.id === 5) {
      // Time limit exceeded
      return {
        success: false,
        output: '',
        error: 'Time limit exceeded',
        runtime,
        memory: result.memory || undefined,
      };
    }

    if (result.status.id >= 7 && result.status.id <= 12) {
      // Runtime error
      return {
        success: false,
        output: result.stdout?.trim() || '',
        error: result.stderr || result.message || result.status.description,
        runtime,
        memory: result.memory || undefined,
      };
    }

    if (result.status.id !== 3) {
      // Other error
      return {
        success: false,
        output: result.stdout?.trim() || '',
        error: result.stderr || result.message || result.status.description,
        runtime,
        memory: result.memory || undefined,
      };
    }

    return {
      success: true,
      output: result.stdout?.trim() || '',
      runtime: result.time ? parseFloat(result.time) * 1000 : runtime,
      memory: result.memory || undefined,
    };
  } catch (error: any) {
    console.error('Code execution error:', error);
    return {
      success: false,
      output: '',
      error: error.message || 'Execution failed',
    };
  }
}

export function validateOutput(actual: string, expected: string): boolean {
  const normalize = (str: string) => {
    const trimmed = str.trim().replace(/\r\n/g, '\n');
    try {
      const parsed = JSON.parse(trimmed);
      return JSON.stringify(parsed);
    } catch {
      return trimmed;
    }
  };

  return normalize(actual) === normalize(expected);
}
