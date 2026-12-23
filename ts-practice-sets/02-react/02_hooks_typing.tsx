// Topic: Typing Hooks (useState, useRef, useReducer)
import React, { useState, useRef, useReducer } from "react";

interface User {
  id: number;
  name: string;
}

// TODO 1: Define a discriminated union type `CounterAction` for:
// { type: "increment" } | { type: "decrement" } | { type: "reset"; payload: number }
type CounterAction = any;

function counterReducer(state: number, action: CounterAction): number {
  switch (action.type) {
    case "increment":
      return state + 1;
    case "decrement":
      return state - 1;
    case "reset":
      return action.payload;
    default:
      return state;
  }
}

export function HooksPractice() {
  // TODO 2: Type `user` state so it can hold `User | null` (initial value: null)
  const [user, setUser] = useState(null);

  // TODO 3: Type `items` state as `string[]`
  const [items, setItems] = useState([]);

  // TODO 4: Type `inputRef` for an HTMLInputElement
  const inputRef = useRef(null);

  const [count, dispatch] = useReducer(counterReducer, 0);

  return (
    <div>
      <input ref={inputRef} placeholder="Focus me" />
      <button onClick={() => inputRef.current?.focus()}>Focus</button>
      <button onClick={() => setUser({ id: 1, name: "Gyanendra" })}>Load User</button>
      <p>User: {user?.name ?? "Guest"} | Items: {items.length} | Count: {count}</p>
      <button onClick={() => dispatch({ type: "increment" })}>+</button>
    </div>
  );
}
