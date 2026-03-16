const PISTON_API_URL = process.env.PISTON_API_URL || 'http://localhost:2000';

interface PistonExecuteRequest {
  language: string;
  version: string;
  files: { content: string }[];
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

// Piston language identifiers
const languageMap: Record<string, string> = {
  JAVASCRIPT: 'javascript',
  PYTHON: 'python',
  JAVA: 'java',
  CPP: 'c++',
  C: 'c',
  TYPESCRIPT: 'typescript',
  GO: 'go',
  RUST: 'rust',
  RUBY: 'ruby',
  PHP: 'php',
  CSHARP: 'csharp',
  KOTLIN: 'kotlin',
  SWIFT: 'swift',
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
if (typeof result === 'string') {
  console.log(result);
} else {
  console.log(JSON.stringify(result));
}`;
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
elif isinstance(result, str):
    print(result)
else:
    print(json.dumps(result))`;
  } else if (language === 'JAVA') {
    return code;
  }

  return code;
}

export async function executeCode(
  code: string,
  language: string,
  input: string = ''
): Promise<{ success: boolean; output: string; error?: string; runtime?: number; memory?: number }> {
  try {
    const pistonLang = languageMap[language];
    if (!pistonLang) {
      throw new Error(`Unsupported language: ${language}`);
    }

    const wrappedCode = wrapCode(code, language, input);

    const requestBody: PistonExecuteRequest = {
      language: pistonLang,
      version: '*',
      files: [{ content: wrappedCode }],
      stdin: '',
      compile_timeout: 3000,
      run_timeout: 3000,
    };

    const startTime = Date.now();

    const response = await fetch(`${PISTON_API_URL}/api/v2/execute`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(requestBody),
    });

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`Piston API error: ${response.statusText} - ${errorText}`);
    }

    const result: PistonExecuteResponse = await response.json();
    const runtime = Date.now() - startTime;

    // Check for compilation errors
    if (result.compile && result.compile.code !== 0) {
      return {
        success: false,
        output: '',
        error: result.compile.stderr || result.compile.output || 'Compilation failed',
        runtime,
      };
    }

    // Check for runtime errors
    if (result.run.code !== 0 || result.run.signal) {
      return {
        success: false,
        output: result.run.stdout?.trim() || '',
        error: result.run.stderr || result.run.output || 'Runtime error',
        runtime,
      };
    }

    return {
      success: true,
      output: result.run.stdout?.trim() || '',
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
