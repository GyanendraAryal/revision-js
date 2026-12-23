// Topic: Extending Native HTML Element Props
import React from "react";

// TODO 1: Define `CustomButtonProps` by extending `React.ComponentProps<"button">`
// and adding a custom prop `variant?: "primary" | "secondary"`
type CustomButtonProps = any;

export function CustomButton({ variant = "primary", className = "", ...rest }: CustomButtonProps) {
  return (
    <button
      className={`btn btn-${variant} ${className}`}
      {...rest}
    />
  );
}
