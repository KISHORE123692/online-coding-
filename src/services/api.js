// Mock APIs for Coding Platform

const MOCK_PROBLEMS = [
  {
    id: 1,
    title: "Two Sum",
    difficulty: "Easy",
    description: "Given an array of integers `nums` and an integer `target`, return indices of the two numbers such that they add up to `target`.\n\nYou may assume that each input would have exactly one solution, and you may not use the same element twice.",
    defaultCode: "function twoSum(nums, target) {\n  // Write your code here\n  \n}"
  },
  {
    id: 2,
    title: "Reverse Linked List",
    difficulty: "Medium",
    description: "Given the `head` of a singly linked list, reverse the list, and return the reversed list.",
    defaultCode: "/**\n * Definition for singly-linked list.\n * function ListNode(val, next) {\n *     this.val = (val===undefined ? 0 : val)\n *     this.next = (next===undefined ? null : next)\n * }\n */\nfunction reverseList(head) {\n  \n}"
  },
  {
    id: 3,
    title: "Merge Intervals",
    difficulty: "Medium",
    description: "Given an array of `intervals` where `intervals[i] = [starti, endi]`, merge all overlapping intervals, and return an array of the non-overlapping intervals that cover all the intervals in the input.",
    defaultCode: "function merge(intervals) {\n  \n}"
  },
  {
    id: 4,
    title: "Median of Two Sorted Arrays",
    difficulty: "Hard",
    description: "Given two sorted arrays `nums1` and `nums2` of size `m` and `n` respectively, return the median of the two sorted arrays.\n\nThe overall run time complexity should be O(log (m+n)).",
    defaultCode: "function findMedianSortedArrays(nums1, nums2) {\n  \n}"
  }
];

export const getProblems = () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(MOCK_PROBLEMS);
    }, 600); // Simulate network latency
  });
};

export const submitCode = (problemId, code) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      // Very basic mock evaluation for demo purposes
      try {
        let status = '';
        let output = '';
        let timeMs = Math.floor(Math.random() * 50) + 10;
        let memoryMb = (Math.random() * 10 + 30).toFixed(1);
        
        // Simulating syntax checks somewhat
        if (code.includes('throw new Error') || code.includes('syntax error')) {
           status = 'Runtime Error';
           output = 'Error: Unexpected token or explicitly thrown error.';
        } else if (code.trim() === '' || code.includes('// Write your code here')) {
           status = 'Wrong Answer';
           output = 'Output: undefined\nExpected: [0, 1]';
        } else {
           status = 'Accepted';
           output = 'All test cases passed!';
        }

        resolve({
          status,
          output,
          stats: {
            time: `${timeMs}ms`,
            memory: `${memoryMb}MB`
          }
        });
      } catch (e) {
        resolve({
           status: 'Runtime Error',
           output: e.toString(),
           stats: null
        });
      }
    }, 1500); // Simulate execution time
  });
};
