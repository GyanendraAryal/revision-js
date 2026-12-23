// Topic: Utility Types (Partial, Pick, Omit, Record)
// Run with: bun 01-vanilla-js/08_utility_types.ts

interface Task {
  id: string;
  title: string;
  description: string;
  completed: boolean;
}

// TODO 1: Use `Partial<Task>` for `updates` in `updateTask`
function updateTask(task: Task, updates: any): Task {
  return { ...task, ...updates };
}

// TODO 2: Create a type `TaskPreview` using `Pick` that keeps only "id" and "title"
type TaskPreview = any;

// TODO 3: Create a type `NewTaskInput` using `Omit` that removes "id" from `Task`
type NewTaskInput = any;

// TODO 4: Create a `Record` mapping role names ("admin" | "editor" | "viewer") to string descriptions
type RoleDescriptions = any;

const roles: RoleDescriptions = {
  admin: "Full system access",
  editor: "Can edit content",
  viewer: "Read-only access",
};

console.log(roles);
