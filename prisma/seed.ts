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

  // Create problems
  const problems = [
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
        java: `public int[] twoSum(int[] nums, int target) {
    // Your code here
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
        java: `public void reverseString(char[] s) {
    // Your code here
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
        java: `public int maxSubArray(int[] nums) {
    // Your code here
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
        java: `public int search(int[] nums, int target) {
    // Your code here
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
        java: `public ListNode mergeTwoLists(ListNode list1, ListNode list2) {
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
        java: `public int maxArea(int[] height) {
    // Your code here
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
        java: `public int maxProfit(int[] prices) {
    // Your code here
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
        java: `public List<List<Integer>> threeSum(int[] nums) {
    // Your code here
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
        java: `public int coinChange(int[] coins, int amount) {
    // Your code here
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
        java: `public int trap(int[] height) {
    // Your code here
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
      companyLogo: "https://logo.clearbit.com/google.com",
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
      companyLogo: "https://logo.clearbit.com/google.com",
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
      companyLogo: "https://logo.clearbit.com/microsoft.com",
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
      companyLogo: "https://logo.clearbit.com/flipkart.com",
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
      companyLogo: "https://logo.clearbit.com/razorpay.com",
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
      companyLogo: "https://logo.clearbit.com/zomato.com",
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
      companyLogo: "https://logo.clearbit.com/swiggy.com",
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
      companyLogo: "https://logo.clearbit.com/phonepe.com",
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
      companyLogo: "https://logo.clearbit.com/cred.club",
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
      companyLogo: "https://logo.clearbit.com/meesho.com",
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
      companyLogo: "https://logo.clearbit.com/zerodha.com",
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
      companyLogo: "https://logo.clearbit.com/groww.in",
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
      companyLogo: "https://logo.clearbit.com/infosys.com",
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
      companyLogo: "https://logo.clearbit.com/tcs.com",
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
      companyLogo: "https://logo.clearbit.com/flipkart.com",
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
      companyLogo: "https://logo.clearbit.com/atlassian.com",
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
      companyLogo: "https://logo.clearbit.com/paytm.com",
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
