// Topic: Async Server Components & Data Fetching
import React from "react";

// TODO 1: Define an interface `Repo` with:
// - id: number
// - name: string
// - stargazers_count: number

async function getRepos(): Promise<any[]> {
  const res = await fetch("https://api.github.com/users/vercel/repos", {
    next: { revalidate: 3600 },
  });
  if (!res.ok) throw new Error("Failed to fetch repos");
  return res.json();
}

export default async function ReposPage() {
  // TODO 2: Ensure `repos` is typed as `Repo[]`
  const repos = await getRepos();

  return (
    <ul>
      {repos.slice(0, 5).map((repo) => (
        <li key={repo.id}>
          {repo.name} — ⭐ {repo.stargazers_count}
        </li>
      ))}
    </ul>
  );
}
