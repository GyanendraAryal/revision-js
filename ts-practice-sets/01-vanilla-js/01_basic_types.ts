// Topic: Basic Types & Type Inference
// Run with: bun 01-vanilla-js/01_basic_types.ts

// TODO 1: Add explicit type annotations for a string, number, and boolean
let courseTitle = "TypeScript Mastery";
let totalModules = 8;
let isCompleted = false;

// TODO 2: Type this array so it only accepts numbers
let quizScores = [85, 92, 78, 95];

// TODO 3: Type this tuple so index 0 is a string (username) and index 1 is a number (xp)
let playerStats = ["Gyanendra", 1500];

// TODO 4: Let TypeScript infer the type of `greeting`, then try assigning a number to see the error
let greeting = "Hello, TypeScript!";
// greeting = 42; // Uncomment to test type checking

console.log({ courseTitle, totalModules, isCompleted, quizScores, playerStats, greeting });
