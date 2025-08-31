import type { IExercise } from "./types";

export const SAMPLE_EXERCISES: IExercise[] = [
  {
    problem_id: "container-water-007",
    name: "Container With Most Water",
    description: `Given n non-negative integers $a_1, a_2, ..., a_n$, where each represents a point at coordinate $(i, a_i)$. n vertical lines are drawn such that the two endpoints of the line i is at $(i, 0)$ and $(i, a_i)$.

Find two lines, which, together with the x-axis forms a container, such that the container contains the most water.

**Note:** You may not slant the container.

The area of water that can be trapped is calculated as:
$$\\text{Area} = \\min(height[i], height[j]) \\times (j - i)$$

where $i < j$ and we want to maximize this area.`,
    difficulty: 2,
    code_template: `function maxArea(height: number[]): number {
    // Your code here
    return 0;
}`,
    guidelines: `
## Guidelines:
- The container is formed by two vertical lines and the x-axis
- Water level is determined by the shorter of the two lines
- Distance between lines affects the total area
- **Mathematical formula:** $Area = \\min(h_i, h_j) \\times |j - i|$

## Hints:
- Use **two pointers** approach for $O(n)$ solution
- Start with widest possible container (leftmost and rightmost)
- Move the pointer with smaller height inward
- **Why this works:** Moving the taller line inward can only decrease area
`,
    solution: `function maxArea(height: number[]): number {
    let left = 0;
    let right = height.length - 1;
    let maxWater = 0;
    
    while (left < right) {
        // Calculate current area
        const width = right - left;
        const currentHeight = Math.min(height[left], height[right]);
        const currentArea = width * currentHeight;
        
        maxWater = Math.max(maxWater, currentArea);
        
        // Move pointer with smaller height
        if (height[left] < height[right]) {
            left++;
        } else {
            right--;
        }
    }
    
    return maxWater;
}`,
    public_test_path: "/tests/container-water/public",
    hidden_test_path: "/tests/container-water/hidden",
    steps: [
      {
        step_id: "step-1",
        step_number: 1,
        title: "Understanding the Problem",
        explanation: `We need to find two vertical lines that can hold the maximum amount of water. 

**Mathematical representation:**
- Given array: $[a_1, a_2, ..., a_n]$
- For any two positions $i$ and $j$ where $i < j$:
- Area = $\\min(a_i, a_j) \\times (j - i)$

**Example:** For array $[1,8,6,2,5,4,8,3,7]$
- Positions 1 and 8 (values 8 and 7): Area = $\\min(8,7) \\times (8-1) = 7 \\times 7 = 49$`,
        solution: `// Mathematical approach:
// For heights = [1,8,6,2,5,4,8,3,7]
// We want to find i, j such that min(height[i], height[j]) * (j-i) is maximum
// 
// Example calculations:
// i=1, j=8: min(8,7) * (8-1) = 7 * 7 = 49
// i=0, j=8: min(1,7) * (8-0) = 1 * 8 = 8`,
      },
      {
        step_id: "step-2",
        step_number: 2,
        title: "Brute Force: $O(n^2)$ Solution",
        explanation: `The straightforward approach checks all possible pairs $(i,j)$ where $i < j$.

**Time Complexity:** $O(n^2)$ - we check $\\binom{n}{2} = \\frac{n(n-1)}{2}$ pairs
**Space Complexity:** $O(1)$

This approach works but is not optimal for large inputs.`,
        solution: `function maxArea(height: number[]): number {
    let maxWater = 0;
    
    // Check all possible pairs (i,j) where i < j
    for (let i = 0; i < height.length; i++) {
        for (let j = i + 1; j < height.length; j++) {
            const width = j - i;
            const currentHeight = Math.min(height[i], height[j]);
            const area = width * currentHeight;
            
            maxWater = Math.max(maxWater, area);
        }
    }
    
    return maxWater;
}`,
      },
      {
        step_id: "step-3",
        step_number: 3,
        title: "Two Pointers: $O(n)$ Optimal Solution",
        explanation: `**Key Insight:** Start with the widest container and strategically narrow it down.

**Algorithm:**
1. Initialize pointers: $left = 0$, $right = n-1$
2. Calculate area: $\\min(height[left], height[right]) \\times (right - left)$
3. Move the pointer with smaller height inward
4. Repeat until pointers meet

**Why this works:**
- Moving the taller line can only decrease area (width decreases, height stays same or decreases)
- Moving the shorter line might increase area (height might increase)

**Mathematical proof:** If $height[left] < height[right]$, then for any $k$ where $left < k < right$:
$$\\min(height[left], height[k]) \\times (k - left) \\leq height[left] \\times (k - left) < height[left] \\times (right - left)$$`,
        solution: `function maxArea(height: number[]): number {
    let left = 0;
    let right = height.length - 1;
    let maxWater = 0;
    
    while (left < right) {
        // Current area calculation
        const width = right - left;
        const currentHeight = Math.min(height[left], height[right]);
        const currentArea = width * currentHeight;
        
        maxWater = Math.max(maxWater, currentArea);
        
        // Move the pointer with smaller height
        // This is the key optimization step
        if (height[left] < height[right]) {
            left++;
        } else {
            right--;
        }
    }
    
    return maxWater;
}`,
      },
    ],
    clos: [
      "Master two-pointer technique for optimization",
      "Understand geometric problem modeling",
      "Learn proof techniques for algorithm correctness",
      "Apply mathematical reasoning to reduce time complexity",
    ],
    time_limit_ms: 5000,
    memory_limit_mb: 128,
    isDone: false,
  },
  {
    problem_id: "longest-substring-008",
    name: "Longest Substring Without Repeating Characters",
    description: `Given a string s, find the length of the **longest substring** without repeating characters.

A **substring** is a contiguous sequence of characters within a string.

**Mathematical Definition:**
Let $S = s_0s_1s_2...s_{n-1}$ be a string of length $n$. A substring $S[i:j]$ is valid if:
$$\\forall p, q \\in [i, j), p \\neq q \\Rightarrow s_p \\neq s_q$$

We want to find: $\\max_{0 \\leq i < j \\leq n} \\{j - i : S[i:j] \\text{ is valid}\\}$

**Examples:**
- Input: \`"abcabcbb"\` → Output: \`3\` (substring: "abc")
- Input: \`"pwwkew"\` → Output: \`3\` (substring: "wke")`,
    difficulty: 2,
    code_template: `function lengthOfLongestSubstring(s: string): number {
    // Your code here
    return 0;
}`,
    guidelines: `
## Guidelines:
- Find the **longest** substring (not subsequence)
- All characters in the substring must be **unique**
- Return the **length**, not the actual substring

## Mathematical Approach:
Use **sliding window** technique with hash map:
- **Window:** $[left, right)$ represents current substring
- **Invariant:** All characters in window are unique
- **Expansion:** Move $right$ pointer to include new characters
- **Contraction:** Move $left$ pointer when duplicate found

## Hints:
- Use a **hash map** to store character positions: $map: char \\rightarrow index$
- **Sliding window:** $O(n)$ time complexity
- When duplicate found, jump $left$ pointer efficiently
`,
    solution: `function lengthOfLongestSubstring(s: string): number {
    const charMap = new Map<string, number>();
    let maxLength = 0;
    let left = 0;
    
    for (let right = 0; right < s.length; right++) {
        const char = s[right];
        
        // If character is already in current window
        if (charMap.has(char) && charMap.get(char)! >= left) {
            // Move left pointer to position after the duplicate
            left = charMap.get(char)! + 1;
        }
        
        // Update character position
        charMap.set(char, right);
        
        // Update maximum length
        maxLength = Math.max(maxLength, right - left + 1);
    }
    
    return maxLength;
}`,
    public_test_path: "/tests/longest-substring/public",
    hidden_test_path: "/tests/longest-substring/hidden",
    steps: [
      {
        step_id: "step-1",
        step_number: 1,
        title: "Problem Analysis",
        explanation: `**Mathematical formulation:**
Given string $S = s_0s_1...s_{n-1}$, we want to find the maximum value of $j - i$ such that all characters in $S[i:j]$ are distinct.

**Key observations:**
1. **Substring property:** Characters must be contiguous
2. **Uniqueness constraint:** $\\forall p, q \\in [i, j), s_p \\neq s_q$ if $p \\neq q$
3. **Optimization goal:** Maximize $|substring|$

**Example analysis:** "abcabcbb"
- "abc" (indices 0-2): length = 3 ✓
- "abca" (indices 0-3): invalid (duplicate 'a')
- "bca" (indices 1-3): length = 3 ✓
- Maximum length = 3`,
        solution: `// Example walkthrough: s = "abcabcbb"
// 
// Valid substrings:
// "a" (0:1) → length 1
// "ab" (0:2) → length 2  
// "abc" (0:3) → length 3 ← maximum so far
// "abca" (0:4) → invalid (duplicate 'a')
// "bca" (1:4) → length 3
// "cab" (2:5) → length 3
// 
// Answer: 3`,
      },
      {
        step_id: "step-2",
        step_number: 2,
        title: "Brute Force: $O(n^3)$ Approach",
        explanation: `**Algorithm:**
1. Generate all possible substrings: $O(n^2)$ substrings
2. Check each substring for uniqueness: $O(n)$ per check
3. Track the maximum length found

**Time Complexity:** $O(n^3)$ - too slow for large inputs
**Space Complexity:** $O(\\min(m,n))$ where $m$ is character set size

**Mathematical representation:**
$$\\max_{0 \\leq i < j \\leq n} \\{j - i : |\\{s_k : i \\leq k < j\\}| = j - i\\}$$`,
        solution: `function lengthOfLongestSubstring(s: string): number {
    let maxLength = 0;
    
    // Check all possible substrings O(n²)
    for (let i = 0; i < s.length; i++) {
        for (let j = i; j < s.length; j++) {
            // Check if substring s[i:j+1] has all unique characters O(n)
            if (hasUniqueCharacters(s, i, j)) {
                maxLength = Math.max(maxLength, j - i + 1);
            }
        }
    }
    
    return maxLength;
}

function hasUniqueCharacters(s: string, start: number, end: number): boolean {
    const seen = new Set<string>();
    for (let k = start; k <= end; k++) {
        if (seen.has(s[k])) {
            return false;
        }
        seen.add(s[k]);
    }
    return true;
}`,
      },
      {
        step_id: "step-3",
        step_number: 3,
        title: "Sliding Window: $O(n)$ Optimal Solution",
        explanation: `**Key insight:** Use sliding window technique with hash map for character tracking.

**Algorithm:**
1. **Window:** $[left, right)$ maintains uniqueness invariant
2. **Expand:** Move $right$ pointer, add $s[right]$ to window
3. **Contract:** If duplicate found, move $left$ past the previous occurrence
4. **Track:** Update maximum length at each step

**Mathematical properties:**
- **Invariant:** $\\forall i, j \\in [left, right), i \\neq j \\Rightarrow s[i] \\neq s[j]$
- **Amortized complexity:** Each character visited at most twice
- **Space optimization:** Hash map size $\\leq \\min(|\\Sigma|, n)$ where $\\Sigma$ is alphabet

**Visualization for "abcabcbb":**
$$\\begin{align}
&\\text{Step 1: } [a]bc... & \\text{length} = 1 \\\\
&\\text{Step 2: } [ab]c... & \\text{length} = 2 \\\\
&\\text{Step 3: } [abc]a... & \\text{length} = 3 \\\\
&\\text{Step 4: } a[bca]... & \\text{length} = 3 \\text{ (skip duplicate 'a')}
\\end{align}$$`,
        solution: `function lengthOfLongestSubstring(s: string): number {
    const charIndexMap = new Map<string, number>();
    let maxLength = 0;
    let left = 0; // Left boundary of sliding window
    
    for (let right = 0; right < s.length; right++) {
        const currentChar = s[right];
        
        // If character exists in current window [left, right)
        if (charIndexMap.has(currentChar) && 
            charIndexMap.get(currentChar)! >= left) {
            // Move left boundary past the duplicate
            left = charIndexMap.get(currentChar)! + 1;
        }
        
        // Update character's latest position
        charIndexMap.set(currentChar, right);
        
        // Update maximum length found so far
        // Current window size: right - left + 1
        maxLength = Math.max(maxLength, right - left + 1);
    }
    
    return maxLength;
}`,
      },
    ],
    clos: [
      "Master sliding window technique",
      "Understand hash map optimization strategies",
      "Learn amortized time complexity analysis",
      "Apply mathematical invariants in algorithm design",
    ],
    time_limit_ms: 6000,
    memory_limit_mb: 256,
    isDone: false,
  },
  {
    problem_id: "3sum-009",
    name: "3Sum",
    description: `Given an integer array nums, return all the triplets \`[nums[i], nums[j], nums[k]]\` such that \`i != j\`, \`i != k\`, and \`j != k\`, and \`nums[i] + nums[j] + nums[k] == 0\`.

**Mathematical Problem:**
Find all unique triplets $(a, b, c)$ from array such that:
$$a + b + c = 0$$
$$\\text{where } a, b, c \\text{ are from distinct indices}$$

**Constraints:**
- $3 \\leq nums.length \\leq 3000$
- $-10^5 \\leq nums[i] \\leq 10^5$
- The solution set must **not contain duplicate triplets**

**Note:** The order of triplets and values within triplets does not matter.

**Example:**
Input: \`nums = [-1,0,1,2,-1,-4]\`
Output: \`[[-1,-1,2],[-1,0,1]]\`

**Mathematical insight:** After sorting, for each fixed $a = nums[i]$, the problem reduces to finding pairs $(b,c)$ such that $b + c = -a$ in the remaining sorted array.`,
    difficulty: 2,
    code_template: `function threeSum(nums: number[]): number[][] {
    // Your code here
    return [];
}`,
    guidelines: `
## Guidelines:
- Find **all unique triplets** that sum to zero
- **No duplicate triplets** in result
- Triplets can be in any order, values within triplets can be in any order

## Mathematical Approach:
1. **Sort the array:** $O(n \\log n)$
2. **Fix first element:** $a = nums[i]$
3. **Two-pointer search:** Find $b, c$ such that $b + c = -a$
4. **Skip duplicates:** Ensure uniqueness

## Key Insights:
- **Sorting enables duplicate skipping:** consecutive equal elements
- **Two-pointer technique:** $O(n)$ for each fixed element
- **Overall complexity:** $O(n^2)$ which is optimal for this problem

## Mathematical Properties:
$$\\text{If } a \\leq b \\leq c \\text{ and } a + b + c = 0, \\text{ then } a \\leq 0 \\leq c$$
`,
    solution: `function threeSum(nums: number[]): number[][] {
    const result: number[][] = [];
    nums.sort((a, b) => a - b); // Sort array
    
    for (let i = 0; i < nums.length - 2; i++) {
        // Skip duplicates for the first element
        if (i > 0 && nums[i] === nums[i - 1]) continue;
        
        let left = i + 1;
        let right = nums.length - 1;
        const target = -nums[i]; // We need left + right = target
        
        while (left < right) {
            const sum = nums[left] + nums[right];
            
            if (sum === target) {
                result.push([nums[i], nums[left], nums[right]]);
                
                // Skip duplicates for left and right pointers
                while (left < right && nums[left] === nums[left + 1]) left++;
                while (left < right && nums[right] === nums[right - 1]) right--;
                
                left++;
                right--;
            } else if (sum < target) {
                left++; // Need larger sum
            } else {
                right--; // Need smaller sum
            }
        }
    }
    
    return result;
}`,
    public_test_path: "/tests/3sum/public",
    hidden_test_path: "/tests/3sum/hidden",
    steps: [
      {
        step_id: "step-1",
        step_number: 1,
        title: "Mathematical Foundation",
        explanation: `**Problem decomposition:**
We want to find all triplets $(a_i, a_j, a_k)$ where $i < j < k$ and:
$$a_i + a_j + a_k = 0$$

**Key insight:** Fix one element $a_i$, then find pairs $(a_j, a_k)$ such that:
$$a_j + a_k = -a_i$$

This reduces **3Sum** to multiple **2Sum** problems.

**Why sorting helps:**
1. **Enables duplicate detection:** $nums[i] = nums[i-1]$ indicates duplicate
2. **Allows two-pointer technique:** For sorted array, we can find pairs efficiently
3. **Maintains mathematical property:** If $a \\leq b \\leq c$ and $a + b + c = 0$, then $a \\leq 0 \\leq c$`,
        solution: `// Mathematical analysis:
// Input: [-1, 0, 1, 2, -1, -4]
// After sorting: [-4, -1, -1, 0, 1, 2]
//
// For each fixed element:
// i=0, nums[i]=-4: Find pairs that sum to 4 in [-1,-1,0,1,2] → None
// i=1, nums[i]=-1: Find pairs that sum to 1 in [-1,0,1,2] → (-1,2), (0,1)  
// i=2, skip (duplicate -1)
// i=3, nums[i]=0: Find pairs that sum to 0 in [1,2] → None
//
// Result: [[-1,-1,2], [-1,0,1]]`,
      },
      {
        step_id: "step-2",
        step_number: 2,
        title: "Brute Force: $O(n^3)$ Solution",
        explanation: `**Algorithm:** Check all possible triplets $(i,j,k)$ where $i < j < k$.

**Mathematical representation:**
$$\\{(nums[i], nums[j], nums[k]) : 0 \\leq i < j < k < n \\land nums[i] + nums[j] + nums[k] = 0\\}$$

**Problems with brute force:**
1. **Time complexity:** $O(n^3)$ - checks $\\binom{n}{3}$ combinations
2. **Duplicate handling:** Need to sort result and remove duplicates
3. **Space complexity:** Potentially $O(n^3)$ for storing all combinations before deduplication

**Total combinations checked:** $\\binom{n}{3} = \\frac{n!}{3!(n-3)!} = \\frac{n(n-1)(n-2)}{6}$`,
        solution: `function threeSum(nums: number[]): number[][] {
    const result: number[][] = [];
    const n = nums.length;
    
    // Check all possible triplets O(n³)
    for (let i = 0; i < n - 2; i++) {
        for (let j = i + 1; j < n - 1; j++) {
            for (let k = j + 1; k < n; k++) {
                if (nums[i] + nums[j] + nums[k] === 0) {
                    // Sort triplet to handle duplicates
                    const triplet = [nums[i], nums[j], nums[k]].sort((a, b) => a - b);
                    result.push(triplet);
                }
            }
        }
    }
    
    // Remove duplicates (expensive operation)
    const uniqueResult = result.filter((triplet, index) => 
        result.findIndex(t => 
            t[0] === triplet[0] && t[1] === triplet[1] && t[2] === triplet[2]
        ) === index
    );
    
    return uniqueResult;
}`,
      },
      {
        step_id: "step-3",
        step_number: 3,
        title: "Optimized Two-Pointer: $O(n^2)$ Solution",
        explanation: `**Mathematical approach:**
1. **Sort array:** $nums[0] \\leq nums[1] \\leq ... \\leq nums[n-1]$
2. **For each $nums[i]$:** Find pairs $(nums[j], nums[k])$ where $j > i$, $k > j$, and $nums[j] + nums[k] = -nums[i]$
3. **Two-pointer technique:** Since array is sorted, we can find pairs in $O(n)$ time

**Key optimizations:**
- **Skip duplicates:** If $nums[i] = nums[i-1]$, skip (same subproblems)
- **Early termination:** If $nums[i] > 0$, no valid triplets exist (all remaining numbers ≥ 0)
- **Efficient pair finding:** Use two pointers instead of nested loops

**Time complexity analysis:**
- **Sorting:** $O(n \\log n)$
- **Main loop:** $O(n) \\times O(n) = O(n^2)$
- **Total:** $O(n^2)$

**Mathematical invariant:** For sorted array and fixed $i$:
$$nums[left] + nums[right] \\begin{cases}
< -nums[i] & \\Rightarrow \\text{increment left} \\\\
> -nums[i] & \\Rightarrow \\text{decrement right} \\\\
= -nums[i] & \\Rightarrow \\text{found triplet}
\\end{cases}$$`,
        solution: `function threeSum(nums: number[]): number[][] {
    const result: number[][] = [];
    nums.sort((a, b) => a - b); // O(n log n)
    
    for (let i = 0; i < nums.length - 2; i++) {
        // Early termination: if current number > 0, 
        // all remaining numbers are ≥ 0, so sum cannot be 0
        if (nums[i] > 0) break;
        
        // Skip duplicates for first element
        if (i > 0 && nums[i] === nums[i - 1]) continue;
        
        // Two-pointer approach for remaining elements
        let left = i + 1;
        let right = nums.length - 1;
        const target = -nums[i];
        
        while (left < right) {
            const currentSum = nums[left] + nums[right];
            
            if (currentSum === target) {
                // Found valid triplet
                result.push([nums[i], nums[left], nums[right]]);
                
                // Skip duplicates for both pointers
                while (left < right && nums[left] === nums[left + 1]) left++;
                while (left < right && nums[right] === nums[right - 1]) right--;
                
                // Move both pointers
                left++;
                right--;
            } else if (currentSum < target) {
                left++; // Need larger sum
            } else {
                right--; // Need smaller sum
            }
        }
    }
    
    return result;
}`,
      },
    ],
    clos: [
      "Apply sorting as preprocessing step",
      "Master two-pointer technique for sorted arrays",
      "Learn duplicate elimination strategies",
      "Understand problem reduction (3Sum → 2Sum)",
    ],
    time_limit_ms: 8000,
    memory_limit_mb: 256,
    isDone: false,
  },
];
