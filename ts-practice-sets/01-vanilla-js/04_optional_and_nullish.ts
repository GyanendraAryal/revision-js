// Topic: Optional Properties & Nullish Handling
// Run with: bun 01-vanilla-js/04_optional_and_nullish.ts

interface UserProfile {
  username: string;
  bio?: string; // Optional property
  social?: {
    github?: string;
  };
}

const user1: UserProfile = { username: "dev_alex" };
const user2: UserProfile = {
  username: "dev_sara",
  bio: "Frontend Engineer",
  social: { github: "github.com/sara" },
};

// TODO 1: Write a function `getDisplayBio(user: UserProfile): string`
// Use nullish coalescing (??) to return `user.bio` if present, or "No bio provided." otherwise.
function getDisplayBio(user: UserProfile): string {
  return "";
}

// TODO 2: Write a function `getGithubHandle(user: UserProfile): string`
// Use optional chaining (?.) and nullish coalescing (??) to safely return the github URL or "N/A".
function getGithubHandle(user: UserProfile): string {
  return "";
}

console.log(getDisplayBio(user1), "|", getGithubHandle(user1));
console.log(getDisplayBio(user2), "|", getGithubHandle(user2));
