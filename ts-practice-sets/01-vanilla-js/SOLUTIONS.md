# Vanilla JS TypeScript Solutions

## 01_basic_types.ts
```ts
let courseTitle: string = "TypeScript Mastery";
let totalModules: number = 8;
let isCompleted: boolean = false;
let quizScores: number[] = [85, 92, 78, 95];
let playerStats: [string, number] = ["Gyanendra", 1500];
```

## 02_interfaces_and_types.ts
```ts
interface Product {
  id: number;
  title: string;
  price: number;
  inStock: boolean;
}
type ID = string | number;
interface DigitalProduct extends Product {
  downloadUrl: string;
  fileSizeMB: number;
}
const sampleBook: DigitalProduct = { ... };
```

## 03_unions_and_intersections.ts
```ts
type RequestStatus = "idle" | "loading" | "success" | "error";
type Timestamped = { createdAt: Date };
type Authorable = { author: string };
type BlogPostMeta = Timestamped & Authorable;
```

## 04_optional_and_nullish.ts
```ts
function getDisplayBio(user: UserProfile): string {
  return user.bio ?? "No bio provided.";
}
function getGithubHandle(user: UserProfile): string {
  return user.social?.github ?? "N/A";
}
```

## 05_functions.ts
```ts
function calculateTotal(price: number, quantity: number, discount?: number): number {
  return price * quantity - (discount ?? 0);
}
function logMessage(message: string): void { ... }
async function fetchGreeting(name: string): Promise<string> { ... }
```

## 06_type_narrowing.ts
```ts
function formatInput(value: string | number): string {
  if (typeof value === "string") return value.toUpperCase();
  return value.toFixed(2);
}
function makeSound(animal: Dog | Cat): string {
  if ("bark" in animal) return animal.bark();
  return animal.meow();
}
```

## 07_generics.ts
```ts
function getFirstElement<T>(items: T[]): T | undefined {
  return items[0];
}
interface ApiResponse<T> {
  success: boolean;
  data: T;
  error?: string;
}
const tagsResponse: ApiResponse<string[]> = { ... };
```

## 08_utility_types.ts
```ts
function updateTask(task: Task, updates: Partial<Task>): Task { ... }
type TaskPreview = Pick<Task, "id" | "title">;
type NewTaskInput = Omit<Task, "id">;
type RoleDescriptions = Record<"admin" | "editor" | "viewer", string>;
```
