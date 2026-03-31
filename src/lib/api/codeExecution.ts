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
    // Match any return type (including pointers like int**, char*, struct Type*, etc.)
    // Find all functions, then filter out common helper function names
    const allMatches = Array.from(code.matchAll(/(?:int|void|string|bool|double|float|char|long|short|struct\s+\w+)[\s*]+(\w+)\s*\(/g));

    if (allMatches.length === 0) return null;

    // Filter out common helper function names
    const helpers = ['cmp', 'compare', 'comparator', 'helper', 'swap', 'min', 'max'];
    const filtered = allMatches.filter(m => !helpers.includes(m[1].toLowerCase()));

    // Return the first non-helper function, or the first function if all are helpers
    return filtered.length > 0 ? filtered[0][1] : allMatches[0][1];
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
    // If code already has a class definition, don't wrap it
    if (code.includes('class ') && code.includes('{')) {
      return code;
    }

    // Check if method signature is too complex for auto-wrapping
    // Complex signatures have: array parameters (int[], String[]), List/Collection types, or >2 parameters
    const hasComplexSignature = /\[\]/.test(code) || // Has array parameter
                                /List<|ArrayList<|Collection<|Map<|Set</.test(code) || // Has collection types
                                (code.match(/,/g) || []).length > 1; // Has >2 parameters

    if (hasComplexSignature) {
      // For complex methods, just return the code as-is
      // User needs to provide their own complete solution with main()
      return code;
    }

    // Extract import statements (if any)
    const importMatches = code.match(/^import\s+.*;$/gm) || [];
    const imports = importMatches.join('\n');

    // Remove imports from the code to avoid duplication
    const codeWithoutImports = code.replace(/^import\s+.*;$\n?/gm, '').trim();

    // Extract return type from method signature
    const returnTypeMatch = codeWithoutImports.match(/public\s+(\S+)\s+\w+\s*\(/);
    const returnType = returnTypeMatch ? returnTypeMatch[1] : 'int';

    const args = inputLines.join(', ');

    return `${imports}${imports ? '\n\n' : ''}public class Solution {
    ${codeWithoutImports}

    // Auto-generated test runner
    public static void main(String[] args) {
        Solution solution = new Solution();
        ${returnType} result = solution.${funcName}(${args});
        System.out.println(result);
    }
}`;
  } else if (language === 'C') {
    // If code already has both includes AND main function, don't wrap it
    if (code.includes('#include') && code.includes('int main(')) {
      return code;
    }

    // Check if function signature is too complex for auto-wrapping
    // Complex signatures have: any pointer params (arrays), pointers to pointers, or returnSize params
    const hasComplexSignature = /\*[^)]*\)/.test(code) || // Has any pointer parameter
                                /returnSize|returnColumnSizes/.test(code) || // Has output size params
                                (code.match(/,/g) || []).length > 1; // Has >2 parameters

    if (hasComplexSignature) {
      // For complex functions, just return the code as-is
      // User needs to provide their own main() function
      return code;
    }

    // Extract existing includes (if any)
    const includeMatches = code.match(/^#include\s+<[^>]+>$/gm) || [];
    const includes = includeMatches.join('\n');

    // Remove includes from the code to avoid duplication
    const codeWithoutIncludes = code.replace(/^#include\s+<[^>]+>$\n?/gm, '').trim();

    // Extract return type from function signature
    const returnTypeMatch = codeWithoutIncludes.match(/(int|void|float|double|char|long)\s+\w+\s*\(/);
    const returnType = returnTypeMatch ? returnTypeMatch[1] : 'int';

    const args = inputLines.join(', ');

    // Add stdio.h if not already included
    const needsStdio = !includes.includes('stdio.h');
    const allIncludes = needsStdio ? `#include <stdio.h>\n${includes}` : includes;

    return `${allIncludes}

${codeWithoutIncludes}

// Auto-generated test runner
int main() {
    ${returnType === 'void' ? `${funcName}(${args});` : `${returnType} result = ${funcName}(${args});
    printf("%${returnType === 'int' || returnType === 'long' ? 'd' : returnType === 'float' || returnType === 'double' ? 'f' : 'c'}\\n", result);`}
    return 0;
}`;
  } else if (language === 'CPP') {
    // If code already has both includes AND main function, don't wrap it
    if (code.includes('#include') && code.includes('int main(')) {
      return code;
    }

    // Check if function signature is too complex for auto-wrapping
    // Complex signatures have: any pointer params (arrays), pointers to pointers, or returnSize params
    const hasComplexSignature = /\*[^)]*\)/.test(code) || // Has any pointer parameter
                                /returnSize|returnColumnSizes/.test(code) || // Has output size params
                                (code.match(/,/g) || []).length > 1; // Has >2 parameters

    if (hasComplexSignature) {
      // For complex functions, just return the code as-is
      return code;
    }

    // Extract existing includes (if any)
    const includeMatches = code.match(/^#include\s+<[^>]+>$/gm) || [];
    const includes = includeMatches.join('\n');

    // Remove includes from the code to avoid duplication
    const codeWithoutIncludes = code.replace(/^#include\s+<[^>]+>$\n?/gm, '').trim();

    // Extract return type from function signature
    const returnTypeMatch = codeWithoutIncludes.match(/(int|void|float|double|char|long|string|bool)\s+\w+\s*\(/);
    const returnType = returnTypeMatch ? returnTypeMatch[1] : 'int';

    const args = inputLines.join(', ');

    // Add iostream if not already included
    const needsIostream = !includes.includes('iostream');
    const allIncludes = needsIostream ? `#include <iostream>\n${includes}` : includes;
    const needsUsing = needsIostream && !code.includes('using namespace std');

    return `${allIncludes}
${needsUsing ? 'using namespace std;\n' : ''}
${codeWithoutIncludes}

// Auto-generated test runner
int main() {
    ${returnType === 'void' ? `${funcName}(${args});` : `${returnType} result = ${funcName}(${args});
    cout << result << endl;`}
    return 0;
}`;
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

    // Check if code has its own main function (complete program)
    // If so, pass input via stdin instead of wrapping it
    const hasCppMain = (language === 'C' || language === 'CPP') &&
                       code.includes('int main(') &&
                       (code.includes('scanf') || code.includes('fgets') || code.includes('cin'));

    const hasJavaMain = language === 'JAVA' &&
                        code.includes('public static void main(') &&
                        (code.includes('Scanner') || code.includes('BufferedReader') || code.includes('System.in'));

    const hasOwnMain = hasCppMain || hasJavaMain;

    const requestBody: PistonExecuteRequest = {
      language: pistonLang,
      version: '*',
      files: [{ content: wrappedCode }],
      stdin: hasOwnMain ? input : '',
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
