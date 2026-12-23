// Topic: Generics (<T>)
// Run with: bun 01-vanilla-js/07_generics.ts

// TODO 1: Convert `getFirstElement` into a generic function `<T>`
// It should accept `items: T[]` and return `T | undefined`
function getFirstElement(items: any[]): any {
  return items[0];
}

// TODO 2: Create a generic interface `ApiResponse<T>` with:
// - success: boolean
// - data: T
// - error?: string

// TODO 3: Use `ApiResponse<string[]>` to type `tagsResponse`
const tagsResponse = {
  success: true,
  data: ["typescript", "react", "nextjs"],
};

const firstNum = getFirstElement([10, 20, 30]);
const firstWord = getFirstElement(["alpha", "beta"]);
console.log({ firstNum, firstWord, tagsResponse });
