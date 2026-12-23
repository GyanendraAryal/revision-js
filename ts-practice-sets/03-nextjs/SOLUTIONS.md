# Next.js TypeScript Solutions

## 01_page_and_layout_props.tsx
```tsx
interface BlogPageProps {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}

export async function DashboardLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ teamId: string }>;
}) { ... }
```

## 02_async_server_components.tsx
```tsx
interface Repo {
  id: number;
  name: string;
  stargazers_count: number;
}
async function getRepos(): Promise<Repo[]> { ... }
```

## 03_server_actions.ts
```ts
export async function createPostAction(
  prevState: ActionState,
  formData: FormData
): Promise<ActionState> { ... }
```

## 04_route_handlers.ts
```ts
export async function GET(request: NextRequest): Promise<NextResponse> { ... }
export async function POST(request: NextRequest): Promise<NextResponse> { ... }
```

## 05_metadata_and_config.ts
```ts
export const siteMetadata: Metadata = { ... };
const nextConfig: NextConfig = { ... };
```
