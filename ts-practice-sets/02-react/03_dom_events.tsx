// Topic: DOM Event Handlers
import React, { useState } from "react";

export function LoginForm() {
  const [email, setEmail] = useState("");

  // TODO 1: Type `e` as `React.ChangeEvent<HTMLInputElement>`
  const handleEmailChange = (e: any) => {
    setEmail(e.target.value);
  };

  // TODO 2: Type `e` as `React.FormEvent<HTMLFormElement>`
  const handleSubmit = (e: any) => {
    e.preventDefault();
    console.log("Submitted:", email);
  };

  // TODO 3: Type `e` as `React.MouseEvent<HTMLButtonElement>`
  const handleClear = (e: any) => {
    e.stopPropagation();
    setEmail("");
  };

  return (
    <form onSubmit={handleSubmit}>
      <input type="email" value={email} onChange={handleEmailChange} />
      <button type="submit">Submit</button>
      <button type="button" onClick={handleClear}>Clear</button>
    </form>
  );
}
