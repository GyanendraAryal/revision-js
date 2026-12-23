// Topic: Union & Intersection Types
// Run with: bun 01-vanilla-js/03_unions_and_intersections.ts

// TODO 1: Define a literal union type `RequestStatus` that allows ONLY:
// "idle" | "loading" | "success" | "error"
type RequestStatus = any;

let currentStatus: RequestStatus = "loading";

// TODO 2: Define two types: `Timestamped` ({ createdAt: Date }) and `Authorable` ({ author: string })
// Combine them into an intersection type called `BlogPostMeta`

// TODO 3: Create an object `postMeta` typed as `BlogPostMeta`
const postMeta = {
  createdAt: new Date(),
  author: "Gyanendra",
};

console.log(currentStatus, postMeta);
