const PISTON_API_URL = process.env.PISTON_API_URL || 'https://emkc.org/api/v2/piston';

interface PistonExecuteRequest {
  language: string;
  version: string;
  files: { name?: string; content: string }[];
  stdin?: string;
  args?: string[];
  compile_timeout?: number;
  run_timeout?: number;
}

interface PistonExecuteResponse {
  language: string;
  version: string;
  run: {
    stdout: string;
    stderr: string;
    code: number;
    signal: string | null;
    output: string;
  };
  compile?: {
    stdout: string;
    stderr: string;
    code: number;
    signal: string | null;
    output: string;
  };
}

const languageMap: Record<string, { id: string; version: string }> = {
  JAVASCRIPT: { id: 'javascript', version: '18.15.0' },
  PYTHON: { id: 'python', version: '3.10.0' },
  JAVA: { id: 'java', version: '15.0.2' },
};

// Extract the function name from the code
function extractFunctionName(code: string, language: string): string | null {
  let match;

  if (language === 'JAVASCRIPT') {
    // Match: function name(...) or var/let/const name = function(...)
    match = code.match(/(?:function\s+(\w+)|(?:var|let|const)\s+(\w+)\s*=\s*function)/);
    return match ? (match[1] || match[2]) : null;
  } else if (language === 'PYTHON') {
    // Match: def name(...)
    match = code.match(/def\s+(\w+)\s*\(/);
    return match ? match[1] : null;
  } else if (language === 'JAVA') {
    // Match: public ... name(...)
    match = code.match(/public\s+\S+\s+(\w+)\s*\(/);
    return match ? match[1] : null;
  }

  return null;
}

// Wrap code to call function and print result
function wrapCode(code: string, language: string, input: string): string {
  const funcName = extractFunctionName(code, language);

  if (!funcName) {
    // If no function found, just return code as-is (user should handle output)
    return code;
  }

  // Parse input lines
  const inputLines = input.split('\n').filter(line => line.trim());

  if (language === 'JAVASCRIPT') {
    const args = inputLines.map(line => {
      // Try to parse as JSON, otherwise use as string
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
    const args = inputLines.map(line => {
      // Python can evaluate most inputs directly
      return line;
    }).join(', ');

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
    // Java is more complex, simplified version
    return code;
  }

  return code;
}

export async function executeCode(
  code: string,
  language: string,
  input: string = ''
): Promise<{ success: boolean; output: string; error?: string; runtime?: number }> {
  try {
    const langConfig = languageMap[language];
    if (!langConfig) {
      throw new Error(`Unsupported language: ${language}`);
    }

    // Wrap the code to automatically call the function and print result
    const wrappedCode = wrapCode(code, language, input);

    const requestBody: PistonExecuteRequest = {
      language: langConfig.id,
      version: langConfig.version,
      files: [{ content: wrappedCode }],
      stdin: '',
      compile_timeout: 10000,
      run_timeout: 5000,
    };

    const startTime = Date.now();
    const response = await fetch(`${PISTON_API_URL}/execute`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(requestBody),
    });

    if (!response.ok) {
      throw new Error(`Piston API error: ${response.statusText}`);
    }

    const result: PistonExecuteResponse = await response.json();
    const runtime = Date.now() - startTime;

    // Check for compilation errors
    if (result.compile && result.compile.code !== 0) {
      return {
        success: false,
        output: '',
        error: result.compile.stderr || result.compile.output,
        runtime,
      };
    }

    // Check for runtime errors
    if (result.run.code !== 0) {
      return {
        success: false,
        output: result.run.stdout.trim(),
        error: result.run.stderr || result.run.output,
        runtime,
      };
    }

    return {
      success: true,
      output: result.run.stdout.trim() || result.run.output.trim(),
      runtime,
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
    // Trim, normalize newlines, and parse JSON to compare values not formatting
    const trimmed = str.trim().replace(/\r\n/g, '\n');
    try {
      // Try to parse and re-stringify for consistent JSON formatting
      const parsed = JSON.parse(trimmed);
      return JSON.stringify(parsed);
    } catch {
      return trimmed;
    }
  };

  return normalize(actual) === normalize(expected);
}
