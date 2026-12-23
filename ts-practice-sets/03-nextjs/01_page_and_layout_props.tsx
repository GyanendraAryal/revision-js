// Topic: Page & Layout Props in Next.js App Router
import React from "react";

// TODO 1: Define `BlogPageProps` where:
// - params is `Promise<{ slug: string }>`
// - searchParams is `Promise<{ [key: string]: string | string[] | undefined }>`
interface BlogPageProps {
  params: any;
  searchParams: any;
}

export default async function BlogPostPage({ params, searchParams }: BlogPageProps) {
  const { slug } = await params;
  const { ref } = await searchParams;

  return (
    <article>
      <h1>Post: {slug}</h1>
      {ref && <p>Referred from: {ref}</p>}
    </article>
  );
}

// TODO 2: Define `DashboardLayoutProps` with `children: React.ReactNode`
// and `params: Promise<{ teamId: string }>`
export async function DashboardLayout({
  children,
  params,
}: {
  children: any;
  params: any;
}) {
  const { teamId } = await params;
  return (
    <section data-team={teamId}>
      {children}
    </section>
  );
}
