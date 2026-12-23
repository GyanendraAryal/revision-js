// Topic: Typing Component Props (Interfaces, Optional Props, children)
import React from "react";

// TODO 1: Define a `CardProps` interface with:
// - title: string
// - subtitle?: string (optional)
// - children: React.ReactNode

export function Card({ title, subtitle, children }: any) {
  return (
    <div className="card">
      <h2>{title}</h2>
      {subtitle && <p>{subtitle}</p>}
      <div>{children}</div>
    </div>
  );
}
