# React TypeScript Solutions

## 01_component_props.tsx
```tsx
interface CardProps {
  title: string;
  subtitle?: string;
  children: React.ReactNode;
}
export function Card({ title, subtitle, children }: CardProps) { ... }
```

## 02_hooks_typing.tsx
```tsx
type CounterAction =
  | { type: "increment" }
  | { type: "decrement" }
  | { type: "reset"; payload: number };

const [user, setUser] = useState<User | null>(null);
const [items, setItems] = useState<string[]>([]);
const inputRef = useRef<HTMLInputElement>(null);
```

## 03_dom_events.tsx
```tsx
const handleEmailChange = (e: React.ChangeEvent<HTMLInputElement>) => { ... };
const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => { ... };
const handleClear = (e: React.MouseEvent<HTMLButtonElement>) => { ... };
```

## 04_context_api.tsx
```tsx
const ThemeContext = createContext<ThemeContextType | null>(null);
```

## 05_extending_html_props.tsx
```tsx
type CustomButtonProps = React.ComponentProps<"button"> & {
  variant?: "primary" | "secondary";
};
```
