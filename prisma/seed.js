"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __generator = (this && this.__generator) || function (thisArg, body) {
    var _ = { label: 0, sent: function() { if (t[0] & 1) throw t[1]; return t[1]; }, trys: [], ops: [] }, f, y, t, g = Object.create((typeof Iterator === "function" ? Iterator : Object).prototype);
    return g.next = verb(0), g["throw"] = verb(1), g["return"] = verb(2), typeof Symbol === "function" && (g[Symbol.iterator] = function() { return this; }), g;
    function verb(n) { return function (v) { return step([n, v]); }; }
    function step(op) {
        if (f) throw new TypeError("Generator is already executing.");
        while (g && (g = 0, op[0] && (_ = 0)), _) try {
            if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
            if (y = 0, t) op = [op[0] & 2, t.value];
            switch (op[0]) {
                case 0: case 1: t = op; break;
                case 4: _.label++; return { value: op[1], done: false };
                case 5: _.label++; y = op[1]; op = [0]; continue;
                case 7: op = _.ops.pop(); _.trys.pop(); continue;
                default:
                    if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) { _ = 0; continue; }
                    if (op[0] === 3 && (!t || (op[1] > t[0] && op[1] < t[3]))) { _.label = op[1]; break; }
                    if (op[0] === 6 && _.label < t[1]) { _.label = t[1]; t = op; break; }
                    if (t && _.label < t[2]) { _.label = t[2]; _.ops.push(op); break; }
                    if (t[2]) _.ops.pop();
                    _.trys.pop(); continue;
            }
            op = body.call(thisArg, _);
        } catch (e) { op = [6, e]; y = 0; } finally { f = t = 0; }
        if (op[0] & 5) throw op[1]; return { value: op[0] ? op[1] : void 0, done: true };
    }
};
Object.defineProperty(exports, "__esModule", { value: true });
var client_1 = require("@prisma/client");
var prisma = new client_1.PrismaClient();
function main() {
    return __awaiter(this, void 0, void 0, function () {
        var count, e_1, problems, _i, problems_1, problemData, companies, createdCompanies, _a, companies_1, company, created, jobs, _b, jobs_1, jobData;
        return __generator(this, function (_c) {
            switch (_c.label) {
                case 0:
                    console.log("🌱 Starting seed...");
                    _c.label = 1;
                case 1:
                    _c.trys.push([1, 10, , 11]);
                    return [4 /*yield*/, prisma.problem.count()];
                case 2:
                    count = _c.sent();
                    if (!(count > 0)) return [3 /*break*/, 9];
                    return [4 /*yield*/, prisma.submission.deleteMany()];
                case 3:
                    _c.sent();
                    return [4 /*yield*/, prisma.problem.deleteMany()];
                case 4:
                    _c.sent();
                    return [4 /*yield*/, prisma.jobApplication.deleteMany()];
                case 5:
                    _c.sent();
                    return [4 /*yield*/, prisma.job.deleteMany()];
                case 6:
                    _c.sent();
                    return [4 /*yield*/, prisma.gitHubRepo.deleteMany()];
                case 7:
                    _c.sent();
                    return [4 /*yield*/, prisma.user.deleteMany()];
                case 8:
                    _c.sent();
                    console.log("✅ Cleared existing data");
                    _c.label = 9;
                case 9: return [3 /*break*/, 11];
                case 10:
                    e_1 = _c.sent();
                    console.log("No existing data to clear");
                    return [3 /*break*/, 11];
                case 11:
                    problems = [
                        {
                            title: "Two Sum",
                            slug: "two-sum",
                            difficulty: "EASY",
                            description: "Given an array of integers `nums` and an integer `target`, return indices of the two numbers such that they add up to `target`.\n\nYou may assume that each input would have **exactly one solution**, and you may not use the same element twice.\n\nYou can return the answer in any order.",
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
                            constraints: "• 2 <= nums.length <= 10^4\n• -10^9 <= nums[i] <= 10^9\n• -10^9 <= target <= 10^9",
                            starterCode: {
                                javascript: "function twoSum(nums, target) {\n  // Your code here\n}",
                                python: "def two_sum(nums, target):\n    # Your code here\n    pass",
                                java: "public int[] twoSum(int[] nums, int target) {\n    // Your code here\n}",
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
                            difficulty: "EASY",
                            description: "Write a function that reverses a string. The input string is given as an array of characters `s`.\n\nYou must do this by modifying the input array in-place with O(1) extra memory.",
                            examples: [
                                {
                                    input: 's = ["h","e","l","l","o"]',
                                    output: '["o","l","l","e","h"]',
                                    explanation: "The string is reversed.",
                                },
                            ],
                            constraints: "• 1 <= s.length <= 10^5\n• s[i] is a printable ascii character",
                            starterCode: {
                                javascript: "function reverseString(s) {\n  // Your code here\n}",
                                python: "def reverse_string(s):\n    # Your code here\n    pass",
                                java: "public void reverseString(char[] s) {\n    // Your code here\n}",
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
                            difficulty: "EASY",
                            description: "A phrase is a **palindrome** if, after converting all uppercase letters into lowercase letters and removing all non-alphanumeric characters, it reads the same forward and backward.\n\nGiven a string `s`, return `true` if it is a palindrome, or `false` otherwise.",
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
                            constraints: "• 1 <= s.length <= 2 * 10^5\n• s consists only of printable ASCII characters",
                            starterCode: {
                                javascript: "function isPalindrome(s) {\n  // Your code here\n}",
                                python: "def is_palindrome(s):\n    # Your code here\n    pass",
                                java: "public boolean isPalindrome(String s) {\n    // Your code here\n}",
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
                            difficulty: "MEDIUM",
                            description: "Given an integer array `nums`, find the subarray with the largest sum, and return its sum.\n\nA **subarray** is a contiguous non-empty sequence of elements within an array.",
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
                                javascript: "function maxSubArray(nums) {\n  // Your code here\n}",
                                python: "def max_sub_array(nums):\n    # Your code here\n    pass",
                                java: "public int maxSubArray(int[] nums) {\n    // Your code here\n}",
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
                            difficulty: "EASY",
                            description: "Given an array of integers `nums` which is sorted in ascending order, and an integer `target`, write a function to search `target` in `nums`.\n\nIf `target` exists, then return its index. Otherwise, return `-1`.\n\nYou must write an algorithm with `O(log n)` runtime complexity.",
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
                            constraints: "• 1 <= nums.length <= 10^4\n• -10^4 < nums[i], target < 10^4\n• All the integers in nums are unique\n• nums is sorted in ascending order",
                            starterCode: {
                                javascript: "function search(nums, target) {\n  // Your code here\n}",
                                python: "def search(nums, target):\n    # Your code here\n    pass",
                                java: "public int search(int[] nums, int target) {\n    // Your code here\n}",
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
                            difficulty: "EASY",
                            description: "You are given the heads of two sorted linked lists `list1` and `list2`.\n\nMerge the two lists into one **sorted** list. The list should be made by splicing together the nodes of the first two lists.\n\nReturn the head of the merged linked list.",
                            examples: [
                                {
                                    input: "list1 = [1,2,4], list2 = [1,3,4]",
                                    output: "[1,1,2,3,4,4]",
                                    explanation: "The merged list is [1,1,2,3,4,4].",
                                },
                            ],
                            constraints: "• The number of nodes in both lists is in the range [0, 50]\n• -100 <= Node.val <= 100\n• Both list1 and list2 are sorted in non-decreasing order",
                            starterCode: {
                                javascript: "function mergeTwoLists(list1, list2) {\n  // Your code here\n}",
                                python: "def merge_two_lists(list1, list2):\n    # Your code here\n    pass",
                                java: "public ListNode mergeTwoLists(ListNode list1, ListNode list2) {\n    // Your code here\n}",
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
                            difficulty: "EASY",
                            description: "Given a string `s` containing just the characters `'('`, `')'`, `'{'`, `'}'`, `'['` and `']'`, determine if the input string is valid.\n\nAn input string is valid if:\n1. Open brackets must be closed by the same type of brackets.\n2. Open brackets must be closed in the correct order.\n3. Every close bracket has a corresponding open bracket of the same type.",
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
                            constraints: "• 1 <= s.length <= 10^4\n• s consists of parentheses only '()[]{}'",
                            starterCode: {
                                javascript: "function isValid(s) {\n  // Your code here\n}",
                                python: "def is_valid(s):\n    # Your code here\n    pass",
                                java: "public boolean isValid(String s) {\n    // Your code here\n}",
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
                            difficulty: "MEDIUM",
                            description: "Given a string `s`, find the length of the **longest substring** without repeating characters.\n\nA **substring** is a contiguous non-empty sequence of characters within a string.",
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
                            constraints: "• 0 <= s.length <= 5 * 10^4\n• s consists of English letters, digits, symbols and spaces",
                            starterCode: {
                                javascript: "function lengthOfLongestSubstring(s) {\n  // Your code here\n}",
                                python: "def length_of_longest_substring(s):\n    # Your code here\n    pass",
                                java: "public int lengthOfLongestSubstring(String s) {\n    // Your code here\n}",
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
                            difficulty: "MEDIUM",
                            description: "You are given an integer array `height` of length `n`. There are `n` vertical lines drawn such that the two endpoints of the `i-th` line are `(i, 0)` and `(i, height[i])`.\n\nFind two lines that together with the x-axis form a container, such that the container contains the most water.\n\nReturn the maximum amount of water a container can store.",
                            examples: [
                                {
                                    input: "height = [1,8,6,2,5,4,8,3,7]",
                                    output: "49",
                                    explanation: "The max area is between index 1 and 8, which is 7 * 7 = 49.",
                                },
                            ],
                            constraints: "• n == height.length\n• 2 <= n <= 10^5\n• 0 <= height[i] <= 10^4",
                            starterCode: {
                                javascript: "function maxArea(height) {\n  // Your code here\n}",
                                python: "def max_area(height):\n    # Your code here\n    pass",
                                java: "public int maxArea(int[] height) {\n    // Your code here\n}",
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
                            difficulty: "EASY",
                            description: "You are climbing a staircase. It takes `n` steps to reach the top.\n\nEach time you can either climb 1 or 2 steps. In how many distinct ways can you climb to the top?",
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
                                javascript: "function climbStairs(n) {\n  // Your code here\n}",
                                python: "def climb_stairs(n):\n    # Your code here\n    pass",
                                java: "public int climbStairs(int n) {\n    // Your code here\n}",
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
                            difficulty: "EASY",
                            description: "You are given an array `prices` where `prices[i]` is the price of a given stock on the `i-th` day.\n\nYou want to maximize your profit by choosing a **single day** to buy one stock and choosing a **different day in the future** to sell that stock.\n\nReturn the maximum profit you can achieve from this transaction. If you cannot achieve any profit, return `0`.",
                            examples: [
                                {
                                    input: "prices = [7,1,5,3,6,4]",
                                    output: "5",
                                    explanation: "Buy on day 2 (price = 1) and sell on day 5 (price = 6), profit = 6-1 = 5.",
                                },
                                {
                                    input: "prices = [7,6,4,3,1]",
                                    output: "0",
                                    explanation: "No transactions are done and the max profit = 0.",
                                },
                            ],
                            constraints: "• 1 <= prices.length <= 10^5\n• 0 <= prices[i] <= 10^4",
                            starterCode: {
                                javascript: "function maxProfit(prices) {\n  // Your code here\n}",
                                python: "def max_profit(prices):\n    # Your code here\n    pass",
                                java: "public int maxProfit(int[] prices) {\n    // Your code here\n}",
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
                            difficulty: "MEDIUM",
                            description: "Given an integer array nums, return all the triplets `[nums[i], nums[j], nums[k]]` such that `i != j`, `i != k`, and `j != k`, and `nums[i] + nums[j] + nums[k] == 0`.\n\nNotice that the solution set must not contain duplicate triplets.",
                            examples: [
                                {
                                    input: "nums = [-1,0,1,2,-1,-4]",
                                    output: "[[-1,-1,2],[-1,0,1]]",
                                    explanation: "The distinct triplets are [-1,0,1] and [-1,-1,2].",
                                },
                            ],
                            constraints: "• 3 <= nums.length <= 3000\n• -10^5 <= nums[i] <= 10^5",
                            starterCode: {
                                javascript: "function threeSum(nums) {\n  // Your code here\n}",
                                python: "def three_sum(nums):\n    # Your code here\n    pass",
                                java: "public List<List<Integer>> threeSum(int[] nums) {\n    // Your code here\n}",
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
                            difficulty: "MEDIUM",
                            description: "Given the `root` of a binary tree, determine if it is a valid binary search tree (BST).\n\nA **valid BST** is defined as follows:\n\u2022 The left subtree of a node contains only nodes with keys **less than** the node's key.\n\u2022 The right subtree of a node contains only nodes with keys **greater than** the node's key.\n\u2022 Both the left and right subtrees must also be binary search trees.",
                            examples: [
                                {
                                    input: "root = [2,1,3]",
                                    output: "true",
                                    explanation: "The tree is a valid BST.",
                                },
                                {
                                    input: "root = [5,1,4,null,null,3,6]",
                                    output: "false",
                                    explanation: "The root node's value is 5 but its right child's value is 4.",
                                },
                            ],
                            constraints: "• The number of nodes in the tree is in the range [1, 10^4]\n• -2^31 <= Node.val <= 2^31 - 1",
                            starterCode: {
                                javascript: "function isValidBST(root) {\n  // Your code here\n}",
                                python: "def is_valid_bst(root):\n    # Your code here\n    pass",
                                java: "public boolean isValidBST(TreeNode root) {\n    // Your code here\n}",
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
                            difficulty: "MEDIUM",
                            description: "You are given an integer array `coins` representing coins of different denominations and an integer `amount` representing a total amount of money.\n\nReturn the fewest number of coins that you need to make up that amount. If that amount of money cannot be made up by any combination of the coins, return `-1`.\n\nYou may assume that you have an infinite number of each kind of coin.",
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
                            constraints: "• 1 <= coins.length <= 12\n• 1 <= coins[i] <= 2^31 - 1\n• 0 <= amount <= 10^4",
                            starterCode: {
                                javascript: "function coinChange(coins, amount) {\n  // Your code here\n}",
                                python: "def coin_change(coins, amount):\n    # Your code here\n    pass",
                                java: "public int coinChange(int[] coins, int amount) {\n    // Your code here\n}",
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
                            difficulty: "HARD",
                            description: "Given `n` non-negative integers representing an elevation map where the width of each bar is `1`, compute how much water it can trap after raining.",
                            examples: [
                                {
                                    input: "height = [0,1,0,2,1,0,1,3,2,1,2,1]",
                                    output: "6",
                                    explanation: "The elevation map can trap 6 units of rain water.",
                                },
                            ],
                            constraints: "• n == height.length\n• 1 <= n <= 2 * 10^4\n• 0 <= height[i] <= 10^5",
                            starterCode: {
                                javascript: "function trap(height) {\n  // Your code here\n}",
                                python: "def trap(height):\n    # Your code here\n    pass",
                                java: "public int trap(int[] height) {\n    // Your code here\n}",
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
                    _i = 0, problems_1 = problems;
                    _c.label = 12;
                case 12:
                    if (!(_i < problems_1.length)) return [3 /*break*/, 15];
                    problemData = problems_1[_i];
                    return [4 /*yield*/, prisma.problem.create({
                            data: problemData,
                        })];
                case 13:
                    _c.sent();
                    _c.label = 14;
                case 14:
                    _i++;
                    return [3 /*break*/, 12];
                case 15:
                    console.log("\u2705 Created ".concat(problems.length, " problems"));
                    companies = [
                        {
                            email: "hr@google.com",
                            username: "Google India",
                            password: "$2b$10$hashedpassword123", // In real app, hash properly
                            role: "COMPANY",
                        },
                        {
                            email: "careers@microsoft.com",
                            username: "Microsoft India",
                            password: "$2b$10$hashedpassword123",
                            role: "COMPANY",
                        },
                        {
                            email: "jobs@flipkart.com",
                            username: "Flipkart",
                            password: "$2b$10$hashedpassword123",
                            role: "COMPANY",
                        },
                        {
                            email: "talent@razorpay.com",
                            username: "Razorpay",
                            password: "$2b$10$hashedpassword123",
                            role: "COMPANY",
                        },
                        {
                            email: "hiring@zomato.com",
                            username: "Zomato",
                            password: "$2b$10$hashedpassword123",
                            role: "COMPANY",
                        },
                        {
                            email: "careers@swiggy.com",
                            username: "Swiggy",
                            password: "$2b$10$hashedpassword123",
                            role: "COMPANY",
                        },
                        {
                            email: "hr@phonepe.com",
                            username: "PhonePe",
                            password: "$2b$10$hashedpassword123",
                            role: "COMPANY",
                        },
                        {
                            email: "jobs@paytm.com",
                            username: "Paytm",
                            password: "$2b$10$hashedpassword123",
                            role: "COMPANY",
                        },
                        {
                            email: "talent@cred.club",
                            username: "CRED",
                            password: "$2b$10$hashedpassword123",
                            role: "COMPANY",
                        },
                        {
                            email: "careers@atlassian.com",
                            username: "Atlassian India",
                            password: "$2b$10$hashedpassword123",
                            role: "COMPANY",
                        },
                        {
                            email: "hr@meesho.com",
                            username: "Meesho",
                            password: "$2b$10$hashedpassword123",
                            role: "COMPANY",
                        },
                        {
                            email: "jobs@zerodha.com",
                            username: "Zerodha",
                            password: "$2b$10$hashedpassword123",
                            role: "COMPANY",
                        },
                        {
                            email: "talent@groww.in",
                            username: "Groww",
                            password: "$2b$10$hashedpassword123",
                            role: "COMPANY",
                        },
                        {
                            email: "careers@infosys.com",
                            username: "Infosys",
                            password: "$2b$10$hashedpassword123",
                            role: "COMPANY",
                        },
                        {
                            email: "hr@wipro.com",
                            username: "Wipro",
                            password: "$2b$10$hashedpassword123",
                            role: "COMPANY",
                        },
                        {
                            email: "jobs@tcs.com",
                            username: "TCS",
                            password: "$2b$10$hashedpassword123",
                            role: "COMPANY",
                        },
                    ];
                    createdCompanies = [];
                    _a = 0, companies_1 = companies;
                    _c.label = 16;
                case 16:
                    if (!(_a < companies_1.length)) return [3 /*break*/, 19];
                    company = companies_1[_a];
                    return [4 /*yield*/, prisma.user.create({
                            data: company,
                        })];
                case 17:
                    created = _c.sent();
                    createdCompanies.push(created);
                    _c.label = 18;
                case 18:
                    _a++;
                    return [3 /*break*/, 16];
                case 19:
                    console.log("\u2705 Created ".concat(companies.length, " company accounts"));
                    jobs = [
                        // Google Jobs
                        {
                            companyId: createdCompanies[0].id,
                            companyName: "Google",
                            companyLogo: "https://logo.clearbit.com/google.com",
                            title: "Software Engineer III",
                            description: "Join Google India and work on products used by billions! We're looking for talented engineers to build next-generation technologies.\n\n**About the Role:**\nAs a Software Engineer at Google, you'll work on projects critical to Google's needs with opportunities to switch teams and projects as you and our fast-paced business grow and evolve.\n\n**What you'll do:**\n- Design, develop, test, deploy, maintain, and improve software\n- Manage individual project priorities, deadlines, and deliverables\n- Work in an agile environment with a focus on code quality\n\n**Why Google India?**\n- Work with world-class engineers\n- Impact billions of users\n- Excellent work-life balance\n- Premium health benefits",
                            location: "Bangalore, Karnataka",
                            type: "FULL_TIME",
                            workMode: "HYBRID",
                            experienceLevel: "MID",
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
                            description: "Be part of Google AI team in India! Work on cutting-edge ML models that power Google Search, Assistant, and more.\n\n**About the Role:**\nWe're looking for ML Engineers who are passionate about developing scalable machine learning solutions.\n\n**What you'll do:**\n- Design and implement ML models for production systems\n- Collaborate with research scientists to implement new algorithms\n- Optimize ML systems for performance and scalability\n- Work on TensorFlow and other ML frameworks",
                            location: "Hyderabad, Telangana",
                            type: "FULL_TIME",
                            workMode: "ONSITE",
                            experienceLevel: "SENIOR",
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
                            description: "Join Microsoft India Development Center and build products that empower every person and organization on the planet!\n\n**About the Role:**\nWork on Azure, Microsoft 365, or other flagship products with teams across the globe.\n\n**What you'll do:**\n- Build scalable web applications using modern frameworks\n- Collaborate with design and product teams\n- Write clean, maintainable, and well-tested code\n- Participate in code reviews and architectural discussions",
                            location: "Noida, Uttar Pradesh",
                            type: "FULL_TIME",
                            workMode: "HYBRID",
                            experienceLevel: "MID",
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
                            description: "Build India's largest e-commerce platform! Join Flipkart and work on systems handling millions of transactions.\n\n**About Flipkart:**\nFlipkart is India's leading e-commerce marketplace with 400M+ registered users.\n\n**What you'll do:**\n- Design and implement scalable backend services\n- Work on order management, inventory, and logistics systems\n- Handle high-traffic scenarios during Big Billion Days\n- Optimize system performance and reliability",
                            location: "Bangalore, Karnataka",
                            type: "FULL_TIME",
                            workMode: "ONSITE",
                            experienceLevel: "MID",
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
                            description: "Build the future of payments in India! Razorpay powers payments for 8M+ businesses.\n\n**About the Role:**\nWork on critical payment infrastructure handling billions of rupees in transactions.\n\n**What you'll do:**\n- Build reliable and secure payment systems\n- Work on UPI, cards, and banking integrations\n- Ensure PCI-DSS compliance\n- Handle peak transaction loads",
                            location: "Bangalore, Karnataka",
                            type: "FULL_TIME",
                            workMode: "HYBRID",
                            experienceLevel: "SENIOR",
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
                            description: "Join Zomato and help millions discover and order food! Work on consumer-facing products.\n\n**About Zomato:**\nZomato is India's largest food delivery platform serving 800+ cities.\n\n**What you'll do:**\n- Build beautiful and performant web applications\n- Work on the consumer app and restaurant partner dashboard\n- Implement A/B tests and optimize conversion\n- Collaborate with designers and product managers",
                            location: "Gurugram, Haryana",
                            type: "FULL_TIME",
                            workMode: "HYBRID",
                            experienceLevel: "MID",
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
                            description: "Build data infrastructure at scale! Swiggy processes millions of orders daily.\n\n**About the Role:**\nDesign and maintain data pipelines that power analytics and ML models.\n\n**What you'll do:**\n- Build and maintain ETL pipelines\n- Work with petabyte-scale data\n- Implement real-time streaming solutions\n- Collaborate with data scientists and analysts",
                            location: "Bangalore, Karnataka",
                            type: "FULL_TIME",
                            workMode: "ONSITE",
                            experienceLevel: "MID",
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
                            description: "Build India's most loved payments app! PhonePe has 450M+ users.\n\n**About the Role:**\nWork on the PhonePe Android app used by millions of Indians daily.\n\n**What you'll do:**\n- Develop new features for the PhonePe app\n- Optimize app performance and battery usage\n- Implement secure payment flows\n- Work on UPI and wallet features",
                            location: "Bangalore, Karnataka",
                            type: "FULL_TIME",
                            workMode: "HYBRID",
                            experienceLevel: "MID",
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
                            description: "Build premium experiences at CRED! Work on one of India's most beautiful apps.\n\n**About CRED:**\nCRED is a members-only credit card bill payment platform.\n\n**What you'll do:**\n- Build delightful iOS experiences\n- Work on animations and micro-interactions\n- Implement new product features\n- Maintain code quality and performance",
                            location: "Bangalore, Karnataka",
                            type: "FULL_TIME",
                            workMode: "ONSITE",
                            experienceLevel: "SENIOR",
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
                            description: "Start your career at Meesho! India's fastest growing social commerce platform.\n\n**About the Program:**\nJoin our fresher program and learn from the best engineers in the industry.\n\n**What you'll do:**\n- Work on real product features\n- Learn software engineering best practices\n- Participate in hackathons and innovation projects\n- Get mentored by senior engineers",
                            location: "Bangalore, Karnataka",
                            type: "FULL_TIME",
                            workMode: "ONSITE",
                            experienceLevel: "FRESHER",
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
                            description: "Build India's largest stock broker platform! Zerodha handles 15% of India's retail trading volume.\n\n**About the Role:**\nWork on low-latency trading systems processing millions of orders.\n\n**What you'll do:**\n- Build and optimize trading systems\n- Work on order matching engines\n- Handle market data feeds\n- Ensure system reliability during market hours",
                            location: "Bangalore, Karnataka",
                            type: "FULL_TIME",
                            workMode: "ONSITE",
                            experienceLevel: "SENIOR",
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
                            description: "Democratize investing with Groww! India's most loved investment platform.\n\n**About Groww:**\nGroww has 40M+ users investing in stocks, mutual funds, and more.\n\n**What you'll do:**\n- Own end-to-end product development\n- Work across the stack\n- Collaborate with product and design\n- Ship features rapidly",
                            location: "Bangalore, Karnataka",
                            type: "FULL_TIME",
                            workMode: "HYBRID",
                            experienceLevel: "MID",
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
                            description: "Join India's leading IT services company! Work with Fortune 500 clients.\n\n**About Infosys:**\nInfosys is a global leader in digital services and consulting.\n\n**What you'll do:**\n- Work on client projects\n- Develop and maintain enterprise applications\n- Participate in agile ceremonies\n- Learn new technologies",
                            location: "Pune, Maharashtra",
                            type: "FULL_TIME",
                            workMode: "HYBRID",
                            experienceLevel: "ENTRY",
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
                            description: "Build and maintain cloud infrastructure at scale with TCS!\n\n**About TCS:**\nTCS is Asia's largest IT services company with 600K+ employees.\n\n**What you'll do:**\n- Set up CI/CD pipelines\n- Manage cloud infrastructure\n- Implement monitoring and alerting\n- Automate deployment processes",
                            location: "Chennai, Tamil Nadu",
                            type: "FULL_TIME",
                            workMode: "ONSITE",
                            experienceLevel: "MID",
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
                            description: "Kickstart your career with Flipkart's internship program!\n\n**About the Program:**\n6-month internship with PPO opportunity for top performers.\n\n**What you'll do:**\n- Work on real product features\n- Learn from senior engineers\n- Present your work to leadership\n- Get mentored throughout",
                            location: "Bangalore, Karnataka",
                            type: "INTERNSHIP",
                            workMode: "ONSITE",
                            experienceLevel: "FRESHER",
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
                            description: "Work remotely from anywhere in India! Join Atlassian's SRE team.\n\n**About Atlassian:**\nMakers of Jira, Confluence, and Trello used by millions of teams.\n\n**What you'll do:**\n- Ensure reliability of Atlassian products\n- Implement monitoring and incident response\n- Work on infrastructure automation\n- Participate in on-call rotations",
                            location: "Remote - India",
                            type: "FULL_TIME",
                            workMode: "REMOTE",
                            experienceLevel: "SENIOR",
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
                            description: "6-month contract role to build Paytm's mobile apps!\n\n**About the Project:**\nWork on consumer-facing features for Paytm app.\n\n**What you'll do:**\n- Develop cross-platform mobile features\n- Work with native modules\n- Optimize app performance\n- Collaborate with backend teams",
                            location: "Noida, Uttar Pradesh",
                            type: "CONTRACT",
                            workMode: "HYBRID",
                            experienceLevel: "MID",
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
                    _b = 0, jobs_1 = jobs;
                    _c.label = 20;
                case 20:
                    if (!(_b < jobs_1.length)) return [3 /*break*/, 23];
                    jobData = jobs_1[_b];
                    return [4 /*yield*/, prisma.job.create({
                            data: jobData,
                        })];
                case 21:
                    _c.sent();
                    _c.label = 22;
                case 22:
                    _b++;
                    return [3 /*break*/, 20];
                case 23:
                    console.log("\u2705 Created ".concat(jobs.length, " jobs"));
                    console.log("🎉 Seed completed successfully!");
                    return [2 /*return*/];
            }
        });
    });
}
main()
    .catch(function (e) {
    console.error("❌ Seed failed:", e);
    process.exit(1);
})
    .finally(function () { return __awaiter(void 0, void 0, void 0, function () {
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0: return [4 /*yield*/, prisma.$disconnect()];
            case 1:
                _a.sent();
                return [2 /*return*/];
        }
    });
}); });
