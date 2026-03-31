import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  console.log("🌱 Starting seed...");

  // Clear existing data (check if tables exist first)
  try {
    const count = await prisma.problem.count();
    if (count > 0) {
      await prisma.submission.deleteMany();
      await prisma.problem.deleteMany();
      await prisma.jobApplication.deleteMany();
      await prisma.job.deleteMany();
      await prisma.gitHubRepo.deleteMany();
      await prisma.user.deleteMany();
      console.log("✅ Cleared existing data");
    }
  } catch (e) {
    console.log("No existing data to clear");
  }

  // Create problems - Starting with Beginner-friendly problems
  const problems = [
    // ===== BEGINNER PROBLEMS (Very Easy - Math & Basics) =====
    {
      title: "Add Two Numbers",
      slug: "add-two-numbers-simple",
      difficulty: "EASY" as const,
      description: `Write a function that takes two numbers as input and returns their sum.

This is a great first problem to get familiar with the coding environment!`,
      examples: [
        {
          input: "a = 2, b = 3",
          output: "5",
          explanation: "2 + 3 = 5",
        },
        {
          input: "a = -1, b = 1",
          output: "0",
          explanation: "-1 + 1 = 0",
        },
      ],
      constraints: "• -1000 <= a, b <= 1000",
      starterCode: {
        javascript: `function add(a, b) {
  // Return the sum of a and b
}`,
        python: `def add(a, b):
    # Return the sum of a and b
    pass`,
        java: `public int add(int a, int b) {
    // Return the sum of a and b
}`,
        c: `int add(int a, int b) {
    // Return the sum of a and b
}`,
        cpp: `int add(int a, int b) {
    // Return the sum of a and b
}`,
      },
      testCases: [
        { input: "2\n3", expectedOutput: "5", isHidden: false },
        { input: "-1\n1", expectedOutput: "0", isHidden: false },
        { input: "100\n200", expectedOutput: "300", isHidden: true },
      ],
      tags: ["math", "beginner"],
    },
    {
      title: "Subtract Two Numbers",
      slug: "subtract-two-numbers",
      difficulty: "EASY" as const,
      description: `Write a function that takes two numbers as input and returns their difference (first minus second).`,
      examples: [
        {
          input: "a = 5, b = 3",
          output: "2",
          explanation: "5 - 3 = 2",
        },
        {
          input: "a = 10, b = 15",
          output: "-5",
          explanation: "10 - 15 = -5",
        },
      ],
      constraints: "• -1000 <= a, b <= 1000",
      starterCode: {
        javascript: `function subtract(a, b) {
  // Return a minus b
}`,
        python: `def subtract(a, b):
    # Return a minus b
    pass`,
        java: `public int subtract(int a, int b) {
    // Return a minus b
}`,
        c: `int subtract(int a, int b) {
    // Return a minus b
}`,
        cpp: `int subtract(int a, int b) {
    // Return a minus b
}`,
      },
      testCases: [
        { input: "5\n3", expectedOutput: "2", isHidden: false },
        { input: "10\n15", expectedOutput: "-5", isHidden: false },
        { input: "0\n0", expectedOutput: "0", isHidden: true },
      ],
      tags: ["math", "beginner"],
    },
    {
      title: "Multiply Two Numbers",
      slug: "multiply-two-numbers",
      difficulty: "EASY" as const,
      description: `Write a function that takes two numbers as input and returns their product.`,
      examples: [
        {
          input: "a = 4, b = 5",
          output: "20",
          explanation: "4 × 5 = 20",
        },
        {
          input: "a = -3, b = 7",
          output: "-21",
          explanation: "-3 × 7 = -21",
        },
      ],
      constraints: "• -100 <= a, b <= 100",
      starterCode: {
        javascript: `function multiply(a, b) {
  // Return a times b
}`,
        python: `def multiply(a, b):
    # Return a times b
    pass`,
        java: `public int multiply(int a, int b) {
    // Return a times b
}`,
        c: `int multiply(int a, int b) {
    // Return a times b
}`,
        cpp: `int multiply(int a, int b) {
    // Return a times b
}`,
      },
      testCases: [
        { input: "4\n5", expectedOutput: "20", isHidden: false },
        { input: "-3\n7", expectedOutput: "-21", isHidden: false },
        { input: "0\n100", expectedOutput: "0", isHidden: true },
      ],
      tags: ["math", "beginner"],
    },
    {
      title: "Divide Two Numbers",
      slug: "divide-two-numbers",
      difficulty: "EASY" as const,
      description: `Write a function that takes two numbers as input and returns the result of dividing the first by the second.

Return the integer part of the division (floor division). If the divisor is 0, return 0.`,
      examples: [
        {
          input: "a = 10, b = 2",
          output: "5",
          explanation: "10 ÷ 2 = 5",
        },
        {
          input: "a = 7, b = 3",
          output: "2",
          explanation: "7 ÷ 3 = 2 (integer division)",
        },
        {
          input: "a = 5, b = 0",
          output: "0",
          explanation: "Division by zero returns 0",
        },
      ],
      constraints: "• -1000 <= a, b <= 1000",
      starterCode: {
        javascript: `function divide(a, b) {
  // Return a divided by b (integer division)
  // Return 0 if b is 0
}`,
        python: `def divide(a, b):
    # Return a divided by b (integer division)
    # Return 0 if b is 0
    pass`,
        java: `public int divide(int a, int b) {
    // Return a divided by b (integer division)
    // Return 0 if b is 0
}`,
        c: `int divide(int a, int b) {
    // Return a divided by b (integer division)
    // Return 0 if b is 0
}`,
        cpp: `int divide(int a, int b) {
    // Return a divided by b (integer division)
    // Return 0 if b is 0
}`,
      },
      testCases: [
        { input: "10\n2", expectedOutput: "5", isHidden: false },
        { input: "7\n3", expectedOutput: "2", isHidden: false },
        { input: "5\n0", expectedOutput: "0", isHidden: false },
        { input: "-10\n3", expectedOutput: "-3", isHidden: true },
      ],
      tags: ["math", "beginner"],
    },
    {
      title: "Find Maximum",
      slug: "find-maximum",
      difficulty: "EASY" as const,
      description: `Write a function that takes two numbers and returns the larger one.`,
      examples: [
        {
          input: "a = 10, b = 20",
          output: "20",
          explanation: "20 is greater than 10",
        },
        {
          input: "a = -5, b = -10",
          output: "-5",
          explanation: "-5 is greater than -10",
        },
      ],
      constraints: "• -1000 <= a, b <= 1000",
      starterCode: {
        javascript: `function findMax(a, b) {
  // Return the larger number
}`,
        python: `def find_max(a, b):
    # Return the larger number
    pass`,
        java: `public int findMax(int a, int b) {
    // Return the larger number
}`,
        c: `int findMax(int a, int b) {
    // Return the larger number
}`,
        cpp: `int findMax(int a, int b) {
    // Return the larger number
}`,
      },
      testCases: [
        { input: "10\n20", expectedOutput: "20", isHidden: false },
        { input: "-5\n-10", expectedOutput: "-5", isHidden: false },
        { input: "5\n5", expectedOutput: "5", isHidden: true },
      ],
      tags: ["math", "beginner", "conditionals"],
    },
    {
      title: "Check Even or Odd",
      slug: "check-even-odd",
      difficulty: "EASY" as const,
      description: `Write a function that checks if a given number is even or odd.

Return "even" if the number is even, "odd" if it's odd.`,
      examples: [
        {
          input: "n = 4",
          output: '"even"',
          explanation: "4 is divisible by 2, so it's even",
        },
        {
          input: "n = 7",
          output: '"odd"',
          explanation: "7 is not divisible by 2, so it's odd",
        },
      ],
      constraints: "• -1000 <= n <= 1000",
      starterCode: {
        javascript: `function checkEvenOdd(n) {
  // Return "even" or "odd"
}`,
        python: `def check_even_odd(n):
    # Return "even" or "odd"
    pass`,
        java: `public String checkEvenOdd(int n) {
    // Return "even" or "odd"
}`,
        c: `#include <stdio.h>

char* checkEvenOdd(int n) {
    // Return "even" or "odd"
}

int main() {
    // TODO: Parse input number from stdin
    // TODO: Call checkEvenOdd function
    // TODO: Print result: "even" or "odd"
    return 0;
}`,
        cpp: `#include <iostream>
using namespace std;

char* checkEvenOdd(int n) {
    // Return "even" or "odd"
}

int main() {
    // TODO: Parse input number from stdin
    // TODO: Call checkEvenOdd function
    // TODO: Print result: "even" or "odd"
    return 0;
}`,
      },
      testCases: [
        { input: "4", expectedOutput: "even", isHidden: false },
        { input: "7", expectedOutput: "odd", isHidden: false },
        { input: "0", expectedOutput: "even", isHidden: true },
      ],
      tags: ["math", "beginner", "conditionals"],
    },
    {
      title: "Sum of Array",
      slug: "sum-of-array",
      difficulty: "EASY" as const,
      description: `Write a function that takes an array of numbers and returns their sum.`,
      examples: [
        {
          input: "nums = [1, 2, 3, 4, 5]",
          output: "15",
          explanation: "1 + 2 + 3 + 4 + 5 = 15",
        },
        {
          input: "nums = [-1, 1]",
          output: "0",
          explanation: "-1 + 1 = 0",
        },
      ],
      constraints: "• 1 <= nums.length <= 1000\n• -1000 <= nums[i] <= 1000",
      starterCode: {
        javascript: `function sumArray(nums) {
  // Return the sum of all numbers in the array
}`,
        python: `def sum_array(nums):
    # Return the sum of all numbers in the array
    pass`,
        java: `import java.util.*;

public class Solution {
    public int sumArray(int[] nums) {
        // Return the sum of all numbers in the array
    }

    public static void main(String[] args) {
        // TODO: Parse input array from stdin (format: [1,2,3,4,5])
        // TODO: Create Solution instance
        // TODO: Call sumArray method
        // TODO: Print result
    }
}`,
        c: `#include <stdio.h>
#include <stdlib.h>

int sumArray(int* nums, int numsSize) {
    // Return the sum of all numbers in the array
}

int main() {
    // TODO: Parse input array from stdin (format: [1,2,3,4,5])
    // TODO: Call sumArray function
    // TODO: Print result
    return 0;
}`,
        cpp: `#include <iostream>
#include <vector>
using namespace std;

int sumArray(int* nums, int numsSize) {
    // Return the sum of all numbers in the array
}

int main() {
    // TODO: Parse input array from stdin (format: [1,2,3,4,5])
    // TODO: Call sumArray function
    // TODO: Print result
    return 0;
}`,
      },
      testCases: [
        { input: "[1,2,3,4,5]", expectedOutput: "15", isHidden: false },
        { input: "[-1,1]", expectedOutput: "0", isHidden: false },
        { input: "[10]", expectedOutput: "10", isHidden: true },
      ],
      tags: ["array", "beginner", "loops"],
    },
    {
      title: "Count Array Length",
      slug: "count-array-length",
      difficulty: "EASY" as const,
      description: `Write a function that returns the number of elements in an array.

**Note**: Try to solve this without using built-in length functions for practice!`,
      examples: [
        {
          input: "arr = [1, 2, 3]",
          output: "3",
          explanation: "The array has 3 elements",
        },
        {
          input: "arr = []",
          output: "0",
          explanation: "Empty array has 0 elements",
        },
      ],
      constraints: "• 0 <= arr.length <= 1000",
      starterCode: {
        javascript: `function countLength(arr) {
  // Return the number of elements
}`,
        python: `def count_length(arr):
    # Return the number of elements
    pass`,
        java: `import java.util.*;

public class Solution {
    public int countLength(int[] arr) {
        // Return the number of elements
    }

    public static void main(String[] args) {
        // TODO: Parse input array from stdin (format: [1,2,3])
        // TODO: Create Solution instance
        // TODO: Call countLength method
        // TODO: Print result
    }
}`,
        c: `#include <stdio.h>
#include <stdlib.h>

int countLength(int* arr, int arrSize) {
    // Return the number of elements
}

int main() {
    // TODO: Parse input array from stdin (format: [1,2,3])
    // TODO: Call countLength function
    // TODO: Print result
    return 0;
}`,
        cpp: `#include <iostream>
#include <vector>
using namespace std;

int countLength(int* arr, int arrSize) {
    // Return the number of elements
}

int main() {
    // TODO: Parse input array from stdin (format: [1,2,3])
    // TODO: Call countLength function
    // TODO: Print result
    return 0;
}`,
      },
      testCases: [
        { input: "[1,2,3]", expectedOutput: "3", isHidden: false },
        { input: "[]", expectedOutput: "0", isHidden: false },
        { input: "[1,1,1,1,1]", expectedOutput: "5", isHidden: true },
      ],
      tags: ["array", "beginner"],
    },
    {
      title: "Reverse a String",
      slug: "reverse-a-string",
      difficulty: "EASY" as const,
      description: `Write a function that takes a string and returns it reversed.`,
      examples: [
        {
          input: 's = "hello"',
          output: '"olleh"',
          explanation: "The string reversed is 'olleh'",
        },
        {
          input: 's = "ab"',
          output: '"ba"',
          explanation: "The string reversed is 'ba'",
        },
      ],
      constraints: "• 1 <= s.length <= 1000",
      starterCode: {
        javascript: `function reverseStr(s) {
  // Return the reversed string
}`,
        python: `def reverse_str(s):
    # Return the reversed string
    pass`,
        java: `public String reverseStr(String s) {
    // Return the reversed string
}`,
        c: `#include <stdio.h>
#include <string.h>

char* reverseStr(char* s) {
    // Return the reversed string
}

int main() {
    // TODO: Parse input string from stdin
    // TODO: Call reverseStr function
    // TODO: Print reversed string
    return 0;
}`,
        cpp: `#include <iostream>
#include <string>
using namespace std;

char* reverseStr(char* s) {
    // Return the reversed string
}

int main() {
    // TODO: Parse input string from stdin
    // TODO: Call reverseStr function
    // TODO: Print reversed string
    return 0;
}`,
      },
      testCases: [
        { input: "hello", expectedOutput: "olleh", isHidden: false },
        { input: "ab", expectedOutput: "ba", isHidden: false },
        { input: "a", expectedOutput: "a", isHidden: true },
      ],
      tags: ["string", "beginner"],
    },
    {
      title: "FizzBuzz",
      slug: "fizzbuzz",
      difficulty: "EASY" as const,
      description: `Given an integer n, return a string based on these rules:
- If n is divisible by 3, return "Fizz"
- If n is divisible by 5, return "Buzz"
- If n is divisible by both 3 and 5, return "FizzBuzz"
- Otherwise, return the number as a string`,
      examples: [
        {
          input: "n = 3",
          output: '"Fizz"',
          explanation: "3 is divisible by 3",
        },
        {
          input: "n = 5",
          output: '"Buzz"',
          explanation: "5 is divisible by 5",
        },
        {
          input: "n = 15",
          output: '"FizzBuzz"',
          explanation: "15 is divisible by both 3 and 5",
        },
      ],
      constraints: "• 1 <= n <= 10000",
      starterCode: {
        javascript: `function fizzBuzz(n) {
  // Return "Fizz", "Buzz", "FizzBuzz", or the number as string
}`,
        python: `def fizz_buzz(n):
    # Return "Fizz", "Buzz", "FizzBuzz", or the number as string
    pass`,
        java: `public String fizzBuzz(int n) {
    // Return "Fizz", "Buzz", "FizzBuzz", or the number as string
}`,
        c: `#include <stdio.h>
#include <stdlib.h>
#include <string.h>

char* fizzBuzz(int n) {
    // Return "Fizz", "Buzz", "FizzBuzz", or the number as string
}

int main() {
    // TODO: Parse input number from stdin
    // TODO: Call fizzBuzz function
    // TODO: Print result: "Fizz", "Buzz", "FizzBuzz", or the number as a string
    return 0;
}`,
        cpp: `#include <iostream>
#include <string>
using namespace std;

char* fizzBuzz(int n) {
    // Return "Fizz", "Buzz", "FizzBuzz", or the number as string
}

int main() {
    // TODO: Parse input number from stdin
    // TODO: Call fizzBuzz function
    // TODO: Print result: "Fizz", "Buzz", "FizzBuzz", or the number as a string
    return 0;
}`,
      },
      testCases: [
        { input: "3", expectedOutput: "Fizz", isHidden: false },
        { input: "5", expectedOutput: "Buzz", isHidden: false },
        { input: "15", expectedOutput: "FizzBuzz", isHidden: false },
        { input: "7", expectedOutput: "7", isHidden: true },
      ],
      tags: ["math", "beginner", "conditionals"],
    },
    {
      title: "Find Factorial",
      slug: "find-factorial",
      difficulty: "EASY" as const,
      description: `Write a function that calculates the factorial of a non-negative integer n.

Factorial of n (written as n!) is the product of all positive integers less than or equal to n.
- 0! = 1
- 5! = 5 × 4 × 3 × 2 × 1 = 120`,
      examples: [
        {
          input: "n = 5",
          output: "120",
          explanation: "5! = 5 × 4 × 3 × 2 × 1 = 120",
        },
        {
          input: "n = 0",
          output: "1",
          explanation: "0! = 1 by definition",
        },
      ],
      constraints: "• 0 <= n <= 12",
      starterCode: {
        javascript: `function factorial(n) {
  // Return n!
}`,
        python: `def factorial(n):
    # Return n!
    pass`,
        java: `public int factorial(int n) {
    // Return n!
}`,
        c: `int factorial(int n) {
    // Return n!
}`,
        cpp: `int factorial(int n) {
    // Return n!
}`,
      },
      testCases: [
        { input: "5", expectedOutput: "120", isHidden: false },
        { input: "0", expectedOutput: "1", isHidden: false },
        { input: "10", expectedOutput: "3628800", isHidden: true },
      ],
      tags: ["math", "beginner", "recursion"],
    },
    // ===== ORIGINAL PROBLEMS =====
    {
      title: "Two Sum",
      slug: "two-sum",
      difficulty: "EASY" as const,
      description: `Given an array of integers \`nums\` and an integer \`target\`, return indices of the two numbers such that they add up to \`target\`.

You may assume that each input would have **exactly one solution**, and you may not use the same element twice.

You can return the answer in any order.`,
      examples: [
        {
          input: "nums = [2,7,11,15], target = 9",
          output: "[0,1]",
          explanation: "Because nums[0] + nums[1] == 9, we return [0, 1].",
        },
        {
          input: "nums = [3,2,4], target = 6",
          output: "[1,2]",
          explanation: "Because nums[1] + nums[2] == 6, we return [1, 2].",
        },
      ],
      constraints:
        "• 2 <= nums.length <= 10^4\n• -10^9 <= nums[i] <= 10^9\n• -10^9 <= target <= 10^9",
      starterCode: {
        javascript: `function twoSum(nums, target) {
  // Your code here
}`,
        python: `def two_sum(nums, target):
    # Your code here
    pass`,
        java: `import java.util.*;

public class Solution {
    public int[] twoSum(int[] nums, int target) {
        // Your code here
    }

    public static void main(String[] args) {
        // TODO: Parse input array and target from stdin
        // TODO: Create Solution instance
        // TODO: Call twoSum method
        // TODO: Print result in JSON format: [index1, index2]
    }
}`,
        c: `#include <stdio.h>
#include <stdlib.h>

int* twoSum(int* nums, int numsSize, int target, int* returnSize) {
    // Your code here
}

int main() {
    // TODO: Parse input array from stdin (format: [1,2,3])
    // TODO: Parse target from stdin
    // TODO: Call twoSum function
    // TODO: Print result in JSON format: [index1, index2]
    return 0;
}`,
        cpp: `#include <iostream>
#include <vector>
using namespace std;

int* twoSum(int* nums, int numsSize, int target, int* returnSize) {
    // Your code here
}

int main() {
    // TODO: Parse input array from stdin (format: [1,2,3])
    // TODO: Parse target from stdin
    // TODO: Call twoSum function
    // TODO: Print result in JSON format: [index1, index2]
    return 0;
}`,
      },
      testCases: [
        { input: "[2,7,11,15]\n9", expectedOutput: "[0,1]", isHidden: false },
        { input: "[3,2,4]\n6", expectedOutput: "[1,2]", isHidden: false },
        { input: "[3,3]\n6", expectedOutput: "[0,1]", isHidden: true },
      ],
      tags: ["array", "hash-table"],
    },
    {
      title: "Reverse String",
      slug: "reverse-string",
      difficulty: "EASY" as const,
      description: `Write a function that reverses a string. The input string is given as an array of characters \`s\`.

You must do this by modifying the input array in-place with O(1) extra memory.`,
      examples: [
        {
          input: 's = ["h","e","l","l","o"]',
          output: '["o","l","l","e","h"]',
          explanation: "The string is reversed.",
        },
      ],
      constraints:
        "• 1 <= s.length <= 10^5\n• s[i] is a printable ascii character",
      starterCode: {
        javascript: `function reverseString(s) {
  // Your code here
}`,
        python: `def reverse_string(s):
    # Your code here
    pass`,
        java: `import java.util.*;

public class Solution {
    public void reverseString(char[] s) {
        // Your code here
    }

    public static void main(String[] args) {
        // TODO: Parse input array from stdin (format: ["h","e","l","l","o"])
        // TODO: Create Solution instance
        // TODO: Call reverseString method
        // TODO: Print result in JSON format: ["o","l","l","e","h"]
    }
}`,
        c: `#include <stdio.h>
#include <stdlib.h>

void reverseString(char* s, int sSize) {
    // Your code here
}

int main() {
    // TODO: Parse input array from stdin (format: ["h","e","l","l","o"])
    // TODO: Call reverseString function
    // TODO: Print result in JSON format: ["o","l","l","e","h"]
    return 0;
}`,
        cpp: `#include <iostream>
#include <vector>
using namespace std;

void reverseString(char* s, int sSize) {
    // Your code here
}

int main() {
    // TODO: Parse input array from stdin (format: ["h","e","l","l","o"])
    // TODO: Call reverseString function
    // TODO: Print result in JSON format: ["o","l","l","e","h"]
    return 0;
}`,
      },
      testCases: [
        {
          input: '["h","e","l","l","o"]',
          expectedOutput: '["o","l","l","e","h"]',
          isHidden: false,
        },
        {
          input: '["H","a","n","n","a","h"]',
          expectedOutput: '["h","a","n","n","a","H"]',
          isHidden: false,
        },
        { input: '["a"]', expectedOutput: '["a"]', isHidden: true },
      ],
      tags: ["string", "two-pointers"],
    },
    {
      title: "Valid Palindrome",
      slug: "valid-palindrome",
      difficulty: "EASY" as const,
      description: `A phrase is a **palindrome** if, after converting all uppercase letters into lowercase letters and removing all non-alphanumeric characters, it reads the same forward and backward.

Given a string \`s\`, return \`true\` if it is a palindrome, or \`false\` otherwise.`,
      examples: [
        {
          input: 's = "A man, a plan, a canal: Panama"',
          output: "true",
          explanation: '"amanaplanacanalpanama" is a palindrome.',
        },
        {
          input: 's = "race a car"',
          output: "false",
          explanation: '"raceacar" is not a palindrome.',
        },
      ],
      constraints:
        "• 1 <= s.length <= 2 * 10^5\n• s consists only of printable ASCII characters",
      starterCode: {
        javascript: `function isPalindrome(s) {
  // Your code here
}`,
        python: `def is_palindrome(s):
    # Your code here
    pass`,
        java: `public boolean isPalindrome(String s) {
    // Your code here
}`,
        c: `bool isPalindrome(char* s) {
    // Your code here
}`,
        cpp: `bool isPalindrome(char* s) {
    // Your code here
}`,
      },
      testCases: [
        {
          input: "A man, a plan, a canal: Panama",
          expectedOutput: "true",
          isHidden: false,
        },
        { input: "race a car", expectedOutput: "false", isHidden: false },
        { input: " ", expectedOutput: "true", isHidden: true },
      ],
      tags: ["string", "two-pointers"],
    },
    {
      title: "Maximum Subarray",
      slug: "maximum-subarray",
      difficulty: "MEDIUM" as const,
      description: `Given an integer array \`nums\`, find the subarray with the largest sum, and return its sum.

A **subarray** is a contiguous non-empty sequence of elements within an array.`,
      examples: [
        {
          input: "nums = [-2,1,-3,4,-1,2,1,-5,4]",
          output: "6",
          explanation: "The subarray [4,-1,2,1] has the largest sum 6.",
        },
        {
          input: "nums = [1]",
          output: "1",
          explanation: "The subarray [1] has the largest sum 1.",
        },
      ],
      constraints: "• 1 <= nums.length <= 10^5\n• -10^4 <= nums[i] <= 10^4",
      starterCode: {
        javascript: `function maxSubArray(nums) {
  // Your code here
}`,
        python: `def max_sub_array(nums):
    # Your code here
    pass`,
        java: `import java.util.*;

public class Solution {
    public int maxSubArray(int[] nums) {
        // Your code here
    }

    public static void main(String[] args) {
        // TODO: Parse input array from stdin (format: [-2,1,-3,4,-1,2,1,-5,4])
        // TODO: Create Solution instance
        // TODO: Call maxSubArray method
        // TODO: Print result
    }
}`,
        c: `#include <stdio.h>
#include <stdlib.h>

int maxSubArray(int* nums, int numsSize) {
    // Your code here
}

int main() {
    // TODO: Parse input array from stdin (format: [-2,1,-3,4,-1,2,1,-5,4])
    // TODO: Call maxSubArray function
    // TODO: Print result
    return 0;
}`,
        cpp: `#include <iostream>
#include <vector>
using namespace std;

int maxSubArray(int* nums, int numsSize) {
    // Your code here
}

int main() {
    // TODO: Parse input array from stdin (format: [-2,1,-3,4,-1,2,1,-5,4])
    // TODO: Call maxSubArray function
    // TODO: Print result
    return 0;
}`,
      },
      testCases: [
        {
          input: "[-2,1,-3,4,-1,2,1,-5,4]",
          expectedOutput: "6",
          isHidden: false,
        },
        { input: "[1]", expectedOutput: "1", isHidden: false },
        { input: "[5,4,-1,7,8]", expectedOutput: "23", isHidden: true },
      ],
      tags: ["array", "dynamic-programming", "divide-and-conquer"],
    },
    {
      title: "Binary Search",
      slug: "binary-search",
      difficulty: "EASY" as const,
      description: `Given an array of integers \`nums\` which is sorted in ascending order, and an integer \`target\`, write a function to search \`target\` in \`nums\`.

If \`target\` exists, then return its index. Otherwise, return \`-1\`.

You must write an algorithm with \`O(log n)\` runtime complexity.`,
      examples: [
        {
          input: "nums = [-1,0,3,5,9,12], target = 9",
          output: "4",
          explanation: "9 exists in nums and its index is 4",
        },
        {
          input: "nums = [-1,0,3,5,9,12], target = 2",
          output: "-1",
          explanation: "2 does not exist in nums so return -1",
        },
      ],
      constraints:
        "• 1 <= nums.length <= 10^4\n• -10^4 < nums[i], target < 10^4\n• All the integers in nums are unique\n• nums is sorted in ascending order",
      starterCode: {
        javascript: `function search(nums, target) {
  // Your code here
}`,
        python: `def search(nums, target):
    # Your code here
    pass`,
        java: `import java.util.*;

public class Solution {
    public int search(int[] nums, int target) {
        // Your code here
    }

    public static void main(String[] args) {
        // TODO: Parse input array from stdin (format: [-1,0,3,5,9,12])
        // TODO: Parse target from stdin
        // TODO: Call search method
        // TODO: Print result
    }
}`,
        c: `#include <stdio.h>
#include <stdlib.h>

int search(int* nums, int numsSize, int target) {
    // Your code here
}

int main() {
    // TODO: Parse input array from stdin (format: [-1,0,3,5,9,12])
    // TODO: Parse target from stdin
    // TODO: Call search function
    // TODO: Print result
    return 0;
}`,
        cpp: `#include <iostream>
#include <vector>
using namespace std;

int search(int* nums, int numsSize, int target) {
    // Your code here
}

int main() {
    // TODO: Parse input array from stdin (format: [-1,0,3,5,9,12])
    // TODO: Parse target from stdin
    // TODO: Call search function
    // TODO: Print result
    return 0;
}`,
      },
      testCases: [
        { input: "[-1,0,3,5,9,12]\n9", expectedOutput: "4", isHidden: false },
        { input: "[-1,0,3,5,9,12]\n2", expectedOutput: "-1", isHidden: false },
        { input: "[5]\n5", expectedOutput: "0", isHidden: true },
      ],
      tags: ["array", "binary-search"],
    },
    {
      title: "Merge Two Sorted Lists",
      slug: "merge-two-sorted-lists",
      difficulty: "EASY" as const,
      description: `You are given the heads of two sorted linked lists \`list1\` and \`list2\`.

Merge the two lists into one **sorted** list. The list should be made by splicing together the nodes of the first two lists.

Return the head of the merged linked list.`,
      examples: [
        {
          input: "list1 = [1,2,4], list2 = [1,3,4]",
          output: "[1,1,2,3,4,4]",
          explanation: "The merged list is [1,1,2,3,4,4].",
        },
      ],
      constraints:
        "• The number of nodes in both lists is in the range [0, 50]\n• -100 <= Node.val <= 100\n• Both list1 and list2 are sorted in non-decreasing order",
      starterCode: {
        javascript: `function mergeTwoLists(list1, list2) {
  // Your code here
}`,
        python: `def merge_two_lists(list1, list2):
    # Your code here
    pass`,
        java: `public class Solution {
    public ListNode mergeTwoLists(ListNode list1, ListNode list2) {
        // Your code here
    }

    public static void main(String[] args) {
        // TODO: Parse input lists from stdin (format: [1,2,4] and [1,3,4])
        // TODO: Create Solution instance
        // TODO: Call mergeTwoLists method
        // TODO: Print result in JSON format: [1,1,2,3,4,4]
    }
}`,
        c: `struct ListNode* mergeTwoLists(struct ListNode* list1, struct ListNode* list2) {
    // Your code here
}`,
        cpp: `struct ListNode* mergeTwoLists(struct ListNode* list1, struct ListNode* list2) {
    // Your code here
}`,
      },
      testCases: [
        {
          input: "[1,2,4]\n[1,3,4]",
          expectedOutput: "[1,1,2,3,4,4]",
          isHidden: false,
        },
        { input: "[]\n[]", expectedOutput: "[]", isHidden: false },
        { input: "[]\n[0]", expectedOutput: "[0]", isHidden: true },
      ],
      tags: ["linked-list", "recursion"],
    },
    {
      title: "Valid Parentheses",
      slug: "valid-parentheses",
      difficulty: "EASY" as const,
      description: `Given a string \`s\` containing just the characters \`'('\`, \`')'\`, \`'{'\`, \`'}'\`, \`'['\` and \`']'\`, determine if the input string is valid.

An input string is valid if:
1. Open brackets must be closed by the same type of brackets.
2. Open brackets must be closed in the correct order.
3. Every close bracket has a corresponding open bracket of the same type.`,
      examples: [
        {
          input: 's = "()"',
          output: "true",
          explanation: "The string is valid.",
        },
        {
          input: 's = "()[]{}"',
          output: "true",
          explanation: "The string is valid.",
        },
        {
          input: 's = "(]"',
          output: "false",
          explanation: "The brackets are not matched.",
        },
      ],
      constraints:
        "• 1 <= s.length <= 10^4\n• s consists of parentheses only '()[]{}'",
      starterCode: {
        javascript: `function isValid(s) {
  // Your code here
}`,
        python: `def is_valid(s):
    # Your code here
    pass`,
        java: `public boolean isValid(String s) {
    // Your code here
}`,
        c: `bool isValid(char* s) {
    // Your code here
}`,
        cpp: `bool isValid(char* s) {
    // Your code here
}`,
      },
      testCases: [
        { input: "()", expectedOutput: "true", isHidden: false },
        { input: "()[]{}", expectedOutput: "true", isHidden: false },
        { input: "(]", expectedOutput: "false", isHidden: true },
      ],
      tags: ["string", "stack"],
    },
    {
      title: "Longest Substring Without Repeating Characters",
      slug: "longest-substring-without-repeating-characters",
      difficulty: "MEDIUM" as const,
      description: `Given a string \`s\`, find the length of the **longest substring** without repeating characters.

A **substring** is a contiguous non-empty sequence of characters within a string.`,
      examples: [
        {
          input: 's = "abcabcbb"',
          output: "3",
          explanation: 'The answer is "abc", with the length of 3.',
        },
        {
          input: 's = "bbbbb"',
          output: "1",
          explanation: 'The answer is "b", with the length of 1.',
        },
      ],
      constraints:
        "• 0 <= s.length <= 5 * 10^4\n• s consists of English letters, digits, symbols and spaces",
      starterCode: {
        javascript: `function lengthOfLongestSubstring(s) {
  // Your code here
}`,
        python: `def length_of_longest_substring(s):
    # Your code here
    pass`,
        java: `public int lengthOfLongestSubstring(String s) {
    // Your code here
}`,
        c: `int lengthOfLongestSubstring(char* s) {
    // Your code here
}`,
        cpp: `int lengthOfLongestSubstring(char* s) {
    // Your code here
}`,
      },
      testCases: [
        { input: "abcabcbb", expectedOutput: "3", isHidden: false },
        { input: "bbbbb", expectedOutput: "1", isHidden: false },
        { input: "pwwkew", expectedOutput: "3", isHidden: true },
      ],
      tags: ["string", "hash-table", "sliding-window"],
    },
    {
      title: "Container With Most Water",
      slug: "container-with-most-water",
      difficulty: "MEDIUM" as const,
      description: `You are given an integer array \`height\` of length \`n\`. There are \`n\` vertical lines drawn such that the two endpoints of the \`i-th\` line are \`(i, 0)\` and \`(i, height[i])\`.

Find two lines that together with the x-axis form a container, such that the container contains the most water.

Return the maximum amount of water a container can store.`,
      examples: [
        {
          input: "height = [1,8,6,2,5,4,8,3,7]",
          output: "49",
          explanation:
            "The max area is between index 1 and 8, which is 7 * 7 = 49.",
        },
      ],
      constraints:
        "• n == height.length\n• 2 <= n <= 10^5\n• 0 <= height[i] <= 10^4",
      starterCode: {
        javascript: `function maxArea(height) {
  // Your code here
}`,
        python: `def max_area(height):
    # Your code here
    pass`,
        java: `import java.util.*;

public class Solution {
    public int maxArea(int[] height) {
        // Your code here
    }

    public static void main(String[] args) {
        // TODO: Parse input array from stdin (format: [1,8,6,2,5,4,8,3,7])
        // TODO: Create Solution instance
        // TODO: Call maxArea method
        // TODO: Print result
    }
}`,
        c: `#include <stdio.h>
#include <stdlib.h>

int maxArea(int* height, int heightSize) {
    // Your code here
}

int main() {
    // TODO: Parse input array from stdin (format: [1,8,6,2,5,4,8,3,7])
    // TODO: Call maxArea function
    // TODO: Print result
    return 0;
}`,
        cpp: `#include <iostream>
#include <vector>
using namespace std;

int maxArea(int* height, int heightSize) {
    // Your code here
}

int main() {
    // TODO: Parse input array from stdin (format: [1,8,6,2,5,4,8,3,7])
    // TODO: Call maxArea function
    // TODO: Print result
    return 0;
}`,
      },
      testCases: [
        { input: "[1,8,6,2,5,4,8,3,7]", expectedOutput: "49", isHidden: false },
        { input: "[1,1]", expectedOutput: "1", isHidden: false },
        { input: "[4,3,2,1,4]", expectedOutput: "16", isHidden: true },
      ],
      tags: ["array", "two-pointers", "greedy"],
    },
    {
      title: "Climbing Stairs",
      slug: "climbing-stairs",
      difficulty: "EASY" as const,
      description: `You are climbing a staircase. It takes \`n\` steps to reach the top.

Each time you can either climb 1 or 2 steps. In how many distinct ways can you climb to the top?`,
      examples: [
        {
          input: "n = 2",
          output: "2",
          explanation: "There are two ways to climb to the top: 1+1 or 2.",
        },
        {
          input: "n = 3",
          output: "3",
          explanation: "There are three ways: 1+1+1, 1+2, or 2+1.",
        },
      ],
      constraints: "• 1 <= n <= 45",
      starterCode: {
        javascript: `function climbStairs(n) {
  // Your code here
}`,
        python: `def climb_stairs(n):
    # Your code here
    pass`,
        java: `public int climbStairs(int n) {
    // Your code here
}`,
        c: `int climbStairs(int n) {
    // Your code here
}`,
        cpp: `int climbStairs(int n) {
    // Your code here
}`,
      },
      testCases: [
        { input: "2", expectedOutput: "2", isHidden: false },
        { input: "3", expectedOutput: "3", isHidden: false },
        { input: "5", expectedOutput: "8", isHidden: true },
      ],
      tags: ["dynamic-programming", "math"],
    },
    {
      title: "Best Time to Buy and Sell Stock",
      slug: "best-time-to-buy-and-sell-stock",
      difficulty: "EASY" as const,
      description: `You are given an array \`prices\` where \`prices[i]\` is the price of a given stock on the \`i-th\` day.

You want to maximize your profit by choosing a **single day** to buy one stock and choosing a **different day in the future** to sell that stock.

Return the maximum profit you can achieve from this transaction. If you cannot achieve any profit, return \`0\`.`,
      examples: [
        {
          input: "prices = [7,1,5,3,6,4]",
          output: "5",
          explanation:
            "Buy on day 2 (price = 1) and sell on day 5 (price = 6), profit = 6-1 = 5.",
        },
        {
          input: "prices = [7,6,4,3,1]",
          output: "0",
          explanation: "No transactions are done and the max profit = 0.",
        },
      ],
      constraints: "• 1 <= prices.length <= 10^5\n• 0 <= prices[i] <= 10^4",
      starterCode: {
        javascript: `function maxProfit(prices) {
  // Your code here
}`,
        python: `def max_profit(prices):
    # Your code here
    pass`,
        java: `import java.util.*;

public class Solution {
    public int maxProfit(int[] prices) {
        // Your code here
    }

    public static void main(String[] args) {
        // TODO: Parse input array from stdin (format: [7,1,5,3,6,4])
        // TODO: Create Solution instance
        // TODO: Call maxProfit method
        // TODO: Print result
    }
}`,
        c: `#include <stdio.h>
#include <stdlib.h>

int maxProfit(int* prices, int pricesSize) {
    // Your code here
}

int main() {
    // TODO: Parse input array from stdin (format: [7,1,5,3,6,4])
    // TODO: Call maxProfit function
    // TODO: Print result
    return 0;
}`,
        cpp: `#include <iostream>
#include <vector>
using namespace std;

int maxProfit(int* prices, int pricesSize) {
    // Your code here
}

int main() {
    // TODO: Parse input array from stdin (format: [7,1,5,3,6,4])
    // TODO: Call maxProfit function
    // TODO: Print result
    return 0;
}`,
      },
      testCases: [
        { input: "[7,1,5,3,6,4]", expectedOutput: "5", isHidden: false },
        { input: "[7,6,4,3,1]", expectedOutput: "0", isHidden: false },
        { input: "[2,4,1]", expectedOutput: "2", isHidden: true },
      ],
      tags: ["array", "dynamic-programming"],
    },
    {
      title: "3Sum",
      slug: "3sum",
      difficulty: "MEDIUM" as const,
      description: `Given an integer array nums, return all the triplets \`[nums[i], nums[j], nums[k]]\` such that \`i != j\`, \`i != k\`, and \`j != k\`, and \`nums[i] + nums[j] + nums[k] == 0\`.

Notice that the solution set must not contain duplicate triplets.`,
      examples: [
        {
          input: "nums = [-1,0,1,2,-1,-4]",
          output: "[[-1,-1,2],[-1,0,1]]",
          explanation: "The distinct triplets are [-1,0,1] and [-1,-1,2].",
        },
      ],
      constraints: "• 3 <= nums.length <= 3000\n• -10^5 <= nums[i] <= 10^5",
      starterCode: {
        javascript: `function threeSum(nums) {
  // Your code here
}`,
        python: `def three_sum(nums):
    # Your code here
    pass`,
        java: `import java.util.*;

public class Solution {
    public List<List<Integer>> threeSum(int[] nums) {
        // Your code here
    }

    public static void main(String[] args) {
        // TODO: Parse input array from stdin (format: [-1,0,1,2,-1,-4])
        // TODO: Create Solution instance
        // TODO: Call threeSum method
        // TODO: Print result in JSON format: [[-1,-1,2],[-1,0,1]]
    }
}`,
        c: `#include <stdio.h>
#include <stdlib.h>

int** threeSum(int* nums, int numsSize, int* returnSize, int** returnColumnSizes) {
    // Your code here
}

int main() {
    // TODO: Parse input array from stdin (format: [-1,0,1,2,-1,-4])
    // TODO: Call threeSum function
    // TODO: Print result in JSON format: [[-1,-1,2],[-1,0,1]]
    // Each triplet should be printed as an array within the main array
    return 0;
}`,
        cpp: `#include <iostream>
#include <vector>
using namespace std;

int** threeSum(int* nums, int numsSize, int* returnSize, int** returnColumnSizes) {
    // Your code here
}

int main() {
    // TODO: Parse input array from stdin (format: [-1,0,1,2,-1,-4])
    // TODO: Call threeSum function
    // TODO: Print result in JSON format: [[-1,-1,2],[-1,0,1]]
    // Each triplet should be printed as an array within the main array
    return 0;
}`,
      },
      testCases: [
        {
          input: "[-1,0,1,2,-1,-4]",
          expectedOutput: "[[-1,-1,2],[-1,0,1]]",
          isHidden: false,
        },
        { input: "[0,1,1]", expectedOutput: "[]", isHidden: false },
        { input: "[0,0,0]", expectedOutput: "[[0,0,0]]", isHidden: true },
      ],
      tags: ["array", "two-pointers", "sorting"],
    },
    {
      title: "Validate Binary Search Tree",
      slug: "validate-binary-search-tree",
      difficulty: "MEDIUM" as const,
      description: `Given the \`root\` of a binary tree, determine if it is a valid binary search tree (BST).

A **valid BST** is defined as follows:
• The left subtree of a node contains only nodes with keys **less than** the node's key.
• The right subtree of a node contains only nodes with keys **greater than** the node's key.
• Both the left and right subtrees must also be binary search trees.`,
      examples: [
        {
          input: "root = [2,1,3]",
          output: "true",
          explanation: "The tree is a valid BST.",
        },
        {
          input: "root = [5,1,4,null,null,3,6]",
          output: "false",
          explanation:
            "The root node's value is 5 but its right child's value is 4.",
        },
      ],
      constraints:
        "• The number of nodes in the tree is in the range [1, 10^4]\n• -2^31 <= Node.val <= 2^31 - 1",
      starterCode: {
        javascript: `function isValidBST(root) {
  // Your code here
}`,
        python: `def is_valid_bst(root):
    # Your code here
    pass`,
        java: `public boolean isValidBST(TreeNode root) {
    // Your code here
}`,
        c: `bool isValidBST(struct TreeNode* root) {
    // Your code here
}`,
        cpp: `bool isValidBST(struct TreeNode* root) {
    // Your code here
}`,
      },
      testCases: [
        { input: "[2,1,3]", expectedOutput: "true", isHidden: false },
        {
          input: "[5,1,4,null,null,3,6]",
          expectedOutput: "false",
          isHidden: false,
        },
        { input: "[1]", expectedOutput: "true", isHidden: true },
      ],
      tags: ["tree", "depth-first-search", "binary-search-tree"],
    },
    {
      title: "Coin Change",
      slug: "coin-change",
      difficulty: "MEDIUM" as const,
      description: `You are given an integer array \`coins\` representing coins of different denominations and an integer \`amount\` representing a total amount of money.

Return the fewest number of coins that you need to make up that amount. If that amount of money cannot be made up by any combination of the coins, return \`-1\`.

You may assume that you have an infinite number of each kind of coin.`,
      examples: [
        {
          input: "coins = [1,2,5], amount = 11",
          output: "3",
          explanation: "11 = 5 + 5 + 1",
        },
        {
          input: "coins = [2], amount = 3",
          output: "-1",
          explanation: "Amount cannot be made up with coin of value 2.",
        },
      ],
      constraints:
        "• 1 <= coins.length <= 12\n• 1 <= coins[i] <= 2^31 - 1\n• 0 <= amount <= 10^4",
      starterCode: {
        javascript: `function coinChange(coins, amount) {
  // Your code here
}`,
        python: `def coin_change(coins, amount):
    # Your code here
    pass`,
        java: `import java.util.*;

public class Solution {
    public int coinChange(int[] coins, int amount) {
        // Your code here
    }

    public static void main(String[] args) {
        // TODO: Parse input array from stdin (format: [1,2,5])
        // TODO: Parse amount from stdin
        // TODO: Call coinChange method
        // TODO: Print result
    }
}`,
        c: `#include <stdio.h>
#include <stdlib.h>

int coinChange(int* coins, int coinsSize, int amount) {
    // Your code here
}

int main() {
    // TODO: Parse input array from stdin (format: [1,2,5])
    // TODO: Parse amount from stdin
    // TODO: Call coinChange function
    // TODO: Print result
    return 0;
}`,
        cpp: `#include <iostream>
#include <vector>
using namespace std;

int coinChange(int* coins, int coinsSize, int amount) {
    // Your code here
}

int main() {
    // TODO: Parse input array from stdin (format: [1,2,5])
    // TODO: Parse amount from stdin
    // TODO: Call coinChange function
    // TODO: Print result
    return 0;
}`,
      },
      testCases: [
        { input: "[1,2,5]\n11", expectedOutput: "3", isHidden: false },
        { input: "[2]\n3", expectedOutput: "-1", isHidden: false },
        { input: "[1]\n0", expectedOutput: "0", isHidden: true },
      ],
      tags: ["array", "dynamic-programming"],
    },
    {
      title: "Trapping Rain Water",
      slug: "trapping-rain-water",
      difficulty: "HARD" as const,
      description: `Given \`n\` non-negative integers representing an elevation map where the width of each bar is \`1\`, compute how much water it can trap after raining.`,
      examples: [
        {
          input: "height = [0,1,0,2,1,0,1,3,2,1,2,1]",
          output: "6",
          explanation: "The elevation map can trap 6 units of rain water.",
        },
      ],
      constraints:
        "• n == height.length\n• 1 <= n <= 2 * 10^4\n• 0 <= height[i] <= 10^5",
      starterCode: {
        javascript: `function trap(height) {
  // Your code here
}`,
        python: `def trap(height):
    # Your code here
    pass`,
        java: `import java.util.*;

public class Solution {
    public int trap(int[] height) {
        // Your code here
    }

    public static void main(String[] args) {
        // TODO: Parse input array from stdin (format: [0,1,0,2,1,0,1,3,2,1,2,1])
        // TODO: Create Solution instance
        // TODO: Call trap method
        // TODO: Print result
    }
}`,
        c: `#include <stdio.h>
#include <stdlib.h>

int trap(int* height, int heightSize) {
    // Your code here
}

int main() {
    // TODO: Parse input array from stdin (format: [0,1,0,2,1,0,1,3,2,1,2,1])
    // TODO: Call trap function
    // TODO: Print result
    return 0;
}`,
        cpp: `#include <iostream>
#include <vector>
using namespace std;

int trap(int* height, int heightSize) {
    // Your code here
}

int main() {
    // TODO: Parse input array from stdin (format: [0,1,0,2,1,0,1,3,2,1,2,1])
    // TODO: Call trap function
    // TODO: Print result
    return 0;
}`,
      },
      testCases: [
        {
          input: "[0,1,0,2,1,0,1,3,2,1,2,1]",
          expectedOutput: "6",
          isHidden: false,
        },
        { input: "[4,2,0,3,2,5]", expectedOutput: "9", isHidden: false },
        { input: "[3,0,2,0,4]", expectedOutput: "7", isHidden: true },
      ],
      tags: ["array", "two-pointers", "dynamic-programming", "stack"],
    },
  ];

  for (const problemData of problems) {
    await prisma.problem.create({
      data: problemData,
    });
  }

  console.log(`✅ Created ${problems.length} problems`);

  // Create company users for job postings
  const companies = [
    {
      email: "hr@google.com",
      username: "Google India",
      password: "$2b$10$hashedpassword123", // In real app, hash properly
      role: "COMPANY" as const,
    },
    {
      email: "careers@microsoft.com",
      username: "Microsoft India",
      password: "$2b$10$hashedpassword123",
      role: "COMPANY" as const,
    },
    {
      email: "jobs@flipkart.com",
      username: "Flipkart",
      password: "$2b$10$hashedpassword123",
      role: "COMPANY" as const,
    },
    {
      email: "talent@razorpay.com",
      username: "Razorpay",
      password: "$2b$10$hashedpassword123",
      role: "COMPANY" as const,
    },
    {
      email: "hiring@zomato.com",
      username: "Zomato",
      password: "$2b$10$hashedpassword123",
      role: "COMPANY" as const,
    },
    {
      email: "careers@swiggy.com",
      username: "Swiggy",
      password: "$2b$10$hashedpassword123",
      role: "COMPANY" as const,
    },
    {
      email: "hr@phonepe.com",
      username: "PhonePe",
      password: "$2b$10$hashedpassword123",
      role: "COMPANY" as const,
    },
    {
      email: "jobs@paytm.com",
      username: "Paytm",
      password: "$2b$10$hashedpassword123",
      role: "COMPANY" as const,
    },
    {
      email: "talent@cred.club",
      username: "CRED",
      password: "$2b$10$hashedpassword123",
      role: "COMPANY" as const,
    },
    {
      email: "careers@atlassian.com",
      username: "Atlassian India",
      password: "$2b$10$hashedpassword123",
      role: "COMPANY" as const,
    },
    {
      email: "hr@meesho.com",
      username: "Meesho",
      password: "$2b$10$hashedpassword123",
      role: "COMPANY" as const,
    },
    {
      email: "jobs@zerodha.com",
      username: "Zerodha",
      password: "$2b$10$hashedpassword123",
      role: "COMPANY" as const,
    },
    {
      email: "talent@groww.in",
      username: "Groww",
      password: "$2b$10$hashedpassword123",
      role: "COMPANY" as const,
    },
    {
      email: "careers@infosys.com",
      username: "Infosys",
      password: "$2b$10$hashedpassword123",
      role: "COMPANY" as const,
    },
    {
      email: "hr@wipro.com",
      username: "Wipro",
      password: "$2b$10$hashedpassword123",
      role: "COMPANY" as const,
    },
    {
      email: "jobs@tcs.com",
      username: "TCS",
      password: "$2b$10$hashedpassword123",
      role: "COMPANY" as const,
    },
  ];

  const createdCompanies: any[] = [];
  for (const company of companies) {
    const created = await prisma.user.create({
      data: company,
    });
    createdCompanies.push(created);
  }

  console.log(`✅ Created ${companies.length} company accounts`);

  // Indian Jobs Data
  const jobs = [
    // Google Jobs
    {
      companyId: createdCompanies[0].id,
      companyName: "Google",
      companyLogo: "https://www.google.com/s2/favicons?domain=google.com&sz=128",
      title: "Software Engineer III",
      description: `Join Google India and work on products used by billions! We're looking for talented engineers to build next-generation technologies.

**About the Role:**
As a Software Engineer at Google, you'll work on projects critical to Google's needs with opportunities to switch teams and projects as you and our fast-paced business grow and evolve.

**What you'll do:**
- Design, develop, test, deploy, maintain, and improve software
- Manage individual project priorities, deadlines, and deliverables
- Work in an agile environment with a focus on code quality

**Why Google India?**
- Work with world-class engineers
- Impact billions of users
- Excellent work-life balance
- Premium health benefits`,
      location: "Bangalore, Karnataka",
      type: "FULL_TIME" as const,
      workMode: "HYBRID" as const,
      experienceLevel: "MID" as const,
      minExperience: 2,
      maxExperience: 5,
      salaryMin: 2500000,
      salaryMax: 4500000,
      salary: "₹25-45 LPA",
      requirements: [
        "Bachelor's degree in Computer Science or equivalent",
        "2+ years of software development experience",
        "Experience with one or more general purpose programming languages",
        "Experience in data structures and algorithms",
      ],
      skills: [
        "Java",
        "Python",
        "Go",
        "Distributed Systems",
        "Data Structures",
        "Algorithms",
        "System Design",
      ],
      benefits: [
        "Health Insurance",
        "Stock Options",
        "Free Meals",
        "Gym Membership",
        "Learning Budget",
        "WFH Setup Allowance",
      ],
      urgentHiring: true,
    },
    {
      companyId: createdCompanies[0].id,
      companyName: "Google",
      companyLogo: "https://www.google.com/s2/favicons?domain=google.com&sz=128",
      title: "Machine Learning Engineer",
      description: `Be part of Google AI team in India! Work on cutting-edge ML models that power Google Search, Assistant, and more.

**About the Role:**
We're looking for ML Engineers who are passionate about developing scalable machine learning solutions.

**What you'll do:**
- Design and implement ML models for production systems
- Collaborate with research scientists to implement new algorithms
- Optimize ML systems for performance and scalability
- Work on TensorFlow and other ML frameworks`,
      location: "Hyderabad, Telangana",
      type: "FULL_TIME" as const,
      workMode: "ONSITE" as const,
      experienceLevel: "SENIOR" as const,
      minExperience: 4,
      maxExperience: 8,
      salaryMin: 4000000,
      salaryMax: 7000000,
      salary: "₹40-70 LPA",
      requirements: [
        "Master's or PhD in CS, ML, or related field",
        "4+ years of ML engineering experience",
        "Strong background in deep learning",
        "Publication record is a plus",
      ],
      skills: [
        "Python",
        "TensorFlow",
        "PyTorch",
        "Deep Learning",
        "NLP",
        "Computer Vision",
        "MLOps",
      ],
      benefits: [
        "Health Insurance",
        "Stock Options",
        "Relocation Bonus",
        "Conference Travel Budget",
      ],
      urgentHiring: false,
    },
    // Microsoft Jobs
    {
      companyId: createdCompanies[1].id,
      companyName: "Microsoft",
      companyLogo: "https://www.google.com/s2/favicons?domain=microsoft.com&sz=128",
      title: "Full Stack Developer",
      description: `Join Microsoft India Development Center and build products that empower every person and organization on the planet!

**About the Role:**
Work on Azure, Microsoft 365, or other flagship products with teams across the globe.

**What you'll do:**
- Build scalable web applications using modern frameworks
- Collaborate with design and product teams
- Write clean, maintainable, and well-tested code
- Participate in code reviews and architectural discussions`,
      location: "Noida, Uttar Pradesh",
      type: "FULL_TIME" as const,
      workMode: "HYBRID" as const,
      experienceLevel: "MID" as const,
      minExperience: 3,
      maxExperience: 6,
      salaryMin: 2000000,
      salaryMax: 3500000,
      salary: "₹20-35 LPA",
      requirements: [
        "Bachelor's in Computer Science or equivalent",
        "3+ years of full-stack development experience",
        "Experience with cloud platforms (Azure preferred)",
        "Strong problem-solving skills",
      ],
      skills: [
        "React",
        "TypeScript",
        "Node.js",
        "Azure",
        "C#",
        ".NET",
        "SQL Server",
        "GraphQL",
      ],
      benefits: [
        "Health Insurance",
        "ESOP",
        "Flexible Working Hours",
        "Learning Platform Access",
      ],
      urgentHiring: true,
    },
    // Flipkart Jobs
    {
      companyId: createdCompanies[2].id,
      companyName: "Flipkart",
      companyLogo: "https://www.google.com/s2/favicons?domain=flipkart.com&sz=128",
      title: "SDE II - Backend",
      description: `Build India's largest e-commerce platform! Join Flipkart and work on systems handling millions of transactions.

**About Flipkart:**
Flipkart is India's leading e-commerce marketplace with 400M+ registered users.

**What you'll do:**
- Design and implement scalable backend services
- Work on order management, inventory, and logistics systems
- Handle high-traffic scenarios during Big Billion Days
- Optimize system performance and reliability`,
      location: "Bangalore, Karnataka",
      type: "FULL_TIME" as const,
      workMode: "ONSITE" as const,
      experienceLevel: "MID" as const,
      minExperience: 2,
      maxExperience: 5,
      salaryMin: 2200000,
      salaryMax: 4000000,
      salary: "₹22-40 LPA",
      requirements: [
        "B.Tech/M.Tech in Computer Science",
        "2+ years of backend development experience",
        "Experience with distributed systems",
        "Strong DSA fundamentals",
      ],
      skills: [
        "Java",
        "Spring Boot",
        "MySQL",
        "Redis",
        "Kafka",
        "Microservices",
        "Docker",
        "Kubernetes",
      ],
      benefits: [
        "ESOPs",
        "Health Insurance",
        "Employee Discount",
        "Cab Facility",
        "Free Meals",
      ],
      urgentHiring: true,
    },
    // Razorpay Jobs
    {
      companyId: createdCompanies[3].id,
      companyName: "Razorpay",
      companyLogo: "https://www.google.com/s2/favicons?domain=razorpay.com&sz=128",
      title: "Senior Software Engineer - Payments",
      description: `Build the future of payments in India! Razorpay powers payments for 8M+ businesses.

**About the Role:**
Work on critical payment infrastructure handling billions of rupees in transactions.

**What you'll do:**
- Build reliable and secure payment systems
- Work on UPI, cards, and banking integrations
- Ensure PCI-DSS compliance
- Handle peak transaction loads`,
      location: "Bangalore, Karnataka",
      type: "FULL_TIME" as const,
      workMode: "HYBRID" as const,
      experienceLevel: "SENIOR" as const,
      minExperience: 4,
      maxExperience: 8,
      salaryMin: 3000000,
      salaryMax: 5500000,
      salary: "₹30-55 LPA",
      requirements: [
        "4+ years of software development experience",
        "Experience with payment systems is a plus",
        "Strong understanding of security principles",
        "Experience with high-throughput systems",
      ],
      skills: [
        "Go",
        "Ruby",
        "PostgreSQL",
        "Redis",
        "AWS",
        "Payment Gateways",
        "Security",
      ],
      benefits: [
        "ESOPs",
        "Unlimited Sick Leave",
        "Health Insurance",
        "Home Office Setup",
        "Learning Budget",
      ],
      urgentHiring: false,
    },
    // Zomato Jobs
    {
      companyId: createdCompanies[4].id,
      companyName: "Zomato",
      companyLogo: "https://www.google.com/s2/favicons?domain=zomato.com&sz=128",
      title: "Frontend Engineer",
      description: `Join Zomato and help millions discover and order food! Work on consumer-facing products.

**About Zomato:**
Zomato is India's largest food delivery platform serving 800+ cities.

**What you'll do:**
- Build beautiful and performant web applications
- Work on the consumer app and restaurant partner dashboard
- Implement A/B tests and optimize conversion
- Collaborate with designers and product managers`,
      location: "Gurugram, Haryana",
      type: "FULL_TIME" as const,
      workMode: "HYBRID" as const,
      experienceLevel: "MID" as const,
      minExperience: 2,
      maxExperience: 5,
      salaryMin: 1800000,
      salaryMax: 3200000,
      salary: "₹18-32 LPA",
      requirements: [
        "2+ years of frontend development experience",
        "Strong JavaScript fundamentals",
        "Experience with React or similar frameworks",
        "Eye for design and UX",
      ],
      skills: [
        "React",
        "TypeScript",
        "Next.js",
        "Tailwind CSS",
        "Redux",
        "GraphQL",
        "Webpack",
      ],
      benefits: [
        "ESOPs",
        "Zomato Credits",
        "Health Insurance",
        "Flexible Hours",
        "WFH Fridays",
      ],
      urgentHiring: true,
    },
    // Swiggy Jobs
    {
      companyId: createdCompanies[5].id,
      companyName: "Swiggy",
      companyLogo: "https://www.google.com/s2/favicons?domain=swiggy.com&sz=128",
      title: "Data Engineer",
      description: `Build data infrastructure at scale! Swiggy processes millions of orders daily.

**About the Role:**
Design and maintain data pipelines that power analytics and ML models.

**What you'll do:**
- Build and maintain ETL pipelines
- Work with petabyte-scale data
- Implement real-time streaming solutions
- Collaborate with data scientists and analysts`,
      location: "Bangalore, Karnataka",
      type: "FULL_TIME" as const,
      workMode: "ONSITE" as const,
      experienceLevel: "MID" as const,
      minExperience: 3,
      maxExperience: 6,
      salaryMin: 2000000,
      salaryMax: 3800000,
      salary: "₹20-38 LPA",
      requirements: [
        "3+ years of data engineering experience",
        "Experience with big data technologies",
        "Strong SQL skills",
        "Knowledge of data warehousing concepts",
      ],
      skills: [
        "Python",
        "Spark",
        "Airflow",
        "Kafka",
        "Snowflake",
        "AWS",
        "Hadoop",
        "Hive",
      ],
      benefits: [
        "Swiggy One Membership",
        "ESOPs",
        "Health Insurance",
        "Mental Health Support",
      ],
      urgentHiring: false,
    },
    // PhonePe Jobs
    {
      companyId: createdCompanies[6].id,
      companyName: "PhonePe",
      companyLogo: "https://www.google.com/s2/favicons?domain=phonepe.com&sz=128",
      title: "Android Developer",
      description: `Build India's most loved payments app! PhonePe has 450M+ users.

**About the Role:**
Work on the PhonePe Android app used by millions of Indians daily.

**What you'll do:**
- Develop new features for the PhonePe app
- Optimize app performance and battery usage
- Implement secure payment flows
- Work on UPI and wallet features`,
      location: "Bangalore, Karnataka",
      type: "FULL_TIME" as const,
      workMode: "HYBRID" as const,
      experienceLevel: "MID" as const,
      minExperience: 2,
      maxExperience: 5,
      salaryMin: 2000000,
      salaryMax: 4000000,
      salary: "₹20-40 LPA",
      requirements: [
        "2+ years of Android development experience",
        "Strong Kotlin skills",
        "Experience with MVVM architecture",
        "Understanding of mobile security",
      ],
      skills: [
        "Kotlin",
        "Android SDK",
        "Jetpack Compose",
        "MVVM",
        "Retrofit",
        "Room",
        "Coroutines",
      ],
      benefits: [
        "ESOPs",
        "Health Insurance",
        "Unlimited Leave",
        "Learning Budget",
      ],
      urgentHiring: true,
    },
    // CRED Jobs
    {
      companyId: createdCompanies[8].id,
      companyName: "CRED",
      companyLogo: "https://www.google.com/s2/favicons?domain=cred.club&sz=128",
      title: "iOS Engineer",
      description: `Build premium experiences at CRED! Work on one of India's most beautiful apps.

**About CRED:**
CRED is a members-only credit card bill payment platform.

**What you'll do:**
- Build delightful iOS experiences
- Work on animations and micro-interactions
- Implement new product features
- Maintain code quality and performance`,
      location: "Bangalore, Karnataka",
      type: "FULL_TIME" as const,
      workMode: "ONSITE" as const,
      experienceLevel: "SENIOR" as const,
      minExperience: 4,
      maxExperience: 8,
      salaryMin: 3500000,
      salaryMax: 6000000,
      salary: "₹35-60 LPA",
      requirements: [
        "4+ years of iOS development experience",
        "Strong Swift skills",
        "Experience with complex UI/animations",
        "Published apps on App Store",
      ],
      skills: [
        "Swift",
        "SwiftUI",
        "UIKit",
        "Core Animation",
        "Combine",
        "MVVM",
        "CI/CD",
      ],
      benefits: [
        "ESOPs",
        "Premium Health Insurance",
        "Unlimited Leave",
        "Top-tier MacBook",
        "Wellness Budget",
      ],
      urgentHiring: false,
    },
    // Meesho Jobs
    {
      companyId: createdCompanies[10].id,
      companyName: "Meesho",
      companyLogo: "https://www.google.com/s2/favicons?domain=meesho.com&sz=128",
      title: "SDE - Fresher",
      description: `Start your career at Meesho! India's fastest growing social commerce platform.

**About the Program:**
Join our fresher program and learn from the best engineers in the industry.

**What you'll do:**
- Work on real product features
- Learn software engineering best practices
- Participate in hackathons and innovation projects
- Get mentored by senior engineers`,
      location: "Bangalore, Karnataka",
      type: "FULL_TIME" as const,
      workMode: "ONSITE" as const,
      experienceLevel: "FRESHER" as const,
      minExperience: 0,
      maxExperience: 1,
      salaryMin: 1200000,
      salaryMax: 1800000,
      salary: "₹12-18 LPA",
      requirements: [
        "B.Tech/B.E in Computer Science (2024 batch)",
        "Strong programming fundamentals",
        "Knowledge of DSA",
        "Good communication skills",
      ],
      skills: ["Java", "Python", "DSA", "DBMS", "OOP", "Git"],
      benefits: [
        "Health Insurance",
        "Joining Bonus",
        "Relocation Support",
        "Learning Platform",
      ],
      urgentHiring: true,
    },
    // Zerodha Jobs
    {
      companyId: createdCompanies[11].id,
      companyName: "Zerodha",
      companyLogo: "https://www.google.com/s2/favicons?domain=zerodha.com&sz=128",
      title: "Backend Engineer - Trading Platform",
      description: `Build India's largest stock broker platform! Zerodha handles 15% of India's retail trading volume.

**About the Role:**
Work on low-latency trading systems processing millions of orders.

**What you'll do:**
- Build and optimize trading systems
- Work on order matching engines
- Handle market data feeds
- Ensure system reliability during market hours`,
      location: "Bangalore, Karnataka",
      type: "FULL_TIME" as const,
      workMode: "ONSITE" as const,
      experienceLevel: "SENIOR" as const,
      minExperience: 5,
      maxExperience: 10,
      salaryMin: 3500000,
      salaryMax: 6500000,
      salary: "₹35-65 LPA",
      requirements: [
        "5+ years of backend development experience",
        "Experience with low-latency systems",
        "Knowledge of financial markets is a plus",
        "Strong system design skills",
      ],
      skills: [
        "Go",
        "Python",
        "PostgreSQL",
        "Redis",
        "Linux",
        "Networking",
        "Performance Optimization",
      ],
      benefits: [
        "Profit Sharing",
        "Health Insurance",
        "No Brokerage Trading",
        "Book Budget",
      ],
      urgentHiring: false,
    },
    // Groww Jobs
    {
      companyId: createdCompanies[12].id,
      companyName: "Groww",
      companyLogo: "https://www.google.com/s2/favicons?domain=groww.in&sz=128",
      title: "Product Engineer",
      description: `Democratize investing with Groww! India's most loved investment platform.

**About Groww:**
Groww has 40M+ users investing in stocks, mutual funds, and more.

**What you'll do:**
- Own end-to-end product development
- Work across the stack
- Collaborate with product and design
- Ship features rapidly`,
      location: "Bangalore, Karnataka",
      type: "FULL_TIME" as const,
      workMode: "HYBRID" as const,
      experienceLevel: "MID" as const,
      minExperience: 2,
      maxExperience: 5,
      salaryMin: 2000000,
      salaryMax: 4000000,
      salary: "₹20-40 LPA",
      requirements: [
        "2+ years of product development experience",
        "Full-stack development skills",
        "Product thinking ability",
        "Startup mindset",
      ],
      skills: ["React", "Node.js", "Java", "MongoDB", "AWS", "Docker", "Agile"],
      benefits: [
        "ESOPs",
        "Health Insurance",
        "Zero Brokerage",
        "Flexible Hours",
        "Team Outings",
      ],
      urgentHiring: true,
    },
    // Infosys Jobs
    {
      companyId: createdCompanies[13].id,
      companyName: "Infosys",
      companyLogo: "https://www.google.com/s2/favicons?domain=infosys.com&sz=128",
      title: "System Engineer",
      description: `Join India's leading IT services company! Work with Fortune 500 clients.

**About Infosys:**
Infosys is a global leader in digital services and consulting.

**What you'll do:**
- Work on client projects
- Develop and maintain enterprise applications
- Participate in agile ceremonies
- Learn new technologies`,
      location: "Pune, Maharashtra",
      type: "FULL_TIME" as const,
      workMode: "HYBRID" as const,
      experienceLevel: "ENTRY" as const,
      minExperience: 0,
      maxExperience: 2,
      salaryMin: 400000,
      salaryMax: 600000,
      salary: "₹4-6 LPA",
      requirements: [
        "Bachelor's degree in CS/IT",
        "Basic programming knowledge",
        "Willingness to learn",
        "Good communication skills",
      ],
      skills: ["Java", "SQL", "HTML", "CSS", "JavaScript", "Agile"],
      benefits: [
        "Health Insurance",
        "Training Programs",
        "Onsite Opportunities",
        "Gratuity",
      ],
      urgentHiring: true,
    },
    // TCS Jobs
    {
      companyId: createdCompanies[15].id,
      companyName: "TCS",
      companyLogo: "https://www.google.com/s2/favicons?domain=tcs.com&sz=128",
      title: "DevOps Engineer",
      description: `Build and maintain cloud infrastructure at scale with TCS!

**About TCS:**
TCS is Asia's largest IT services company with 600K+ employees.

**What you'll do:**
- Set up CI/CD pipelines
- Manage cloud infrastructure
- Implement monitoring and alerting
- Automate deployment processes`,
      location: "Chennai, Tamil Nadu",
      type: "FULL_TIME" as const,
      workMode: "ONSITE" as const,
      experienceLevel: "MID" as const,
      minExperience: 3,
      maxExperience: 6,
      salaryMin: 800000,
      salaryMax: 1400000,
      salary: "₹8-14 LPA",
      requirements: [
        "3+ years of DevOps experience",
        "Experience with cloud platforms",
        "Knowledge of CI/CD tools",
        "Scripting skills",
      ],
      skills: [
        "AWS",
        "Docker",
        "Kubernetes",
        "Jenkins",
        "Terraform",
        "Linux",
        "Python",
        "Ansible",
      ],
      benefits: [
        "Health Insurance",
        "Global Exposure",
        "Training",
        "Performance Bonus",
      ],
      urgentHiring: false,
    },
    // Internships
    {
      companyId: createdCompanies[2].id,
      companyName: "Flipkart",
      companyLogo: "https://www.google.com/s2/favicons?domain=flipkart.com&sz=128",
      title: "Software Engineering Intern",
      description: `Kickstart your career with Flipkart's internship program!

**About the Program:**
6-month internship with PPO opportunity for top performers.

**What you'll do:**
- Work on real product features
- Learn from senior engineers
- Present your work to leadership
- Get mentored throughout`,
      location: "Bangalore, Karnataka",
      type: "INTERNSHIP" as const,
      workMode: "ONSITE" as const,
      experienceLevel: "FRESHER" as const,
      minExperience: 0,
      maxExperience: 0,
      salaryMin: 60000,
      salaryMax: 80000,
      salary: "₹60-80K/month",
      requirements: [
        "Currently pursuing B.Tech/M.Tech",
        "Strong DSA skills",
        "Available for 6 months",
        "CGPA > 7.0",
      ],
      skills: ["Java", "Python", "DSA", "Problem Solving", "Git"],
      benefits: [
        "Stipend",
        "Laptop",
        "Mentorship",
        "PPO Opportunity",
        "Swag Kit",
      ],
      urgentHiring: true,
    },
    // Remote Jobs
    {
      companyId: createdCompanies[9].id,
      companyName: "Atlassian",
      companyLogo: "https://www.google.com/s2/favicons?domain=atlassian.com&sz=128",
      title: "Site Reliability Engineer",
      description: `Work remotely from anywhere in India! Join Atlassian's SRE team.

**About Atlassian:**
Makers of Jira, Confluence, and Trello used by millions of teams.

**What you'll do:**
- Ensure reliability of Atlassian products
- Implement monitoring and incident response
- Work on infrastructure automation
- Participate in on-call rotations`,
      location: "Remote - India",
      type: "FULL_TIME" as const,
      workMode: "REMOTE" as const,
      experienceLevel: "SENIOR" as const,
      minExperience: 5,
      maxExperience: 10,
      salaryMin: 4000000,
      salaryMax: 7000000,
      salary: "₹40-70 LPA",
      requirements: [
        "5+ years of SRE/DevOps experience",
        "Experience with large-scale distributed systems",
        "Strong incident management skills",
        "Excellent communication skills",
      ],
      skills: [
        "AWS",
        "GCP",
        "Kubernetes",
        "Terraform",
        "Python",
        "Go",
        "Prometheus",
        "Grafana",
      ],
      benefits: [
        "100% Remote",
        "Home Office Budget",
        "Stock Options",
        "Unlimited PTO",
        "Learning Budget",
      ],
      urgentHiring: false,
    },
    // Contract Jobs
    {
      companyId: createdCompanies[7].id,
      companyName: "Paytm",
      companyLogo: "https://www.google.com/s2/favicons?domain=paytm.com&sz=128",
      title: "React Native Developer (Contract)",
      description: `6-month contract role to build Paytm's mobile apps!

**About the Project:**
Work on consumer-facing features for Paytm app.

**What you'll do:**
- Develop cross-platform mobile features
- Work with native modules
- Optimize app performance
- Collaborate with backend teams`,
      location: "Noida, Uttar Pradesh",
      type: "CONTRACT" as const,
      workMode: "HYBRID" as const,
      experienceLevel: "MID" as const,
      minExperience: 2,
      maxExperience: 5,
      salaryMin: 150000,
      salaryMax: 250000,
      salary: "₹1.5-2.5L/month",
      requirements: [
        "2+ years of React Native experience",
        "Published apps on stores",
        "Available for 6-month contract",
        "Immediate joiner preferred",
      ],
      skills: [
        "React Native",
        "TypeScript",
        "Redux",
        "Native Modules",
        "iOS",
        "Android",
      ],
      benefits: [
        "Competitive Pay",
        "Flexible Hours",
        "Potential FTE Conversion",
      ],
      urgentHiring: true,
    },
  ];

  for (const jobData of jobs) {
    await prisma.job.create({
      data: {
        ...jobData,
        isActive: true,
      },
    });
  }

  console.log(`✅ Created ${jobs.length} jobs`);
  console.log("🎉 Seed completed successfully!");
}

main()
  .catch((e) => {
    console.error("❌ Seed failed:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
