import type { ICodeLanguage } from "./types";

export enum EXERCISE_LEVEL {
  EASY = "Easy",
  MEDIUM = "Medium",
  HARD = "Hard",
}

export const SUPPORTED_CODE_LANGUAGES: ICodeLanguage[] = [
  {
    id: "python",
    name: "Python",
    code_snippet: `def solution():
    # Your code here
    pass`,
  },
  {
    id: "javascript",
    name: "JavaScript",
    code_snippet: `function solution() {
    // Your code here
}`,
  },
  {
    id: "cpp",
    name: "C++",
    code_snippet: `class Solution {
public:
    int solution() {
        // Your code here
        return 0;
    }
};`,
  },
];
