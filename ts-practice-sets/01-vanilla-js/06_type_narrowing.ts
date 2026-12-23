// Topic: Type Narrowing & Type Guards
// Run with: bun 01-vanilla-js/06_type_narrowing.ts

// TODO 1: Use `typeof` to narrow `value`
// If string -> return uppercase string; if number -> return value fixed to 2 decimal places
function formatInput(value: string | number): string {
  // Write your narrowing logic here
  return "";
}

// TODO 2: Use the `in` operator to narrow between `Dog` and `Cat`
interface Dog {
  bark: () => string;
}

interface Cat {
  meow: () => string;
}

function makeSound(animal: Dog | Cat): string {
  // Check if "bark" is in animal
  return "";
}

console.log(formatInput("hello"), formatInput(3.14159));
console.log(makeSound({ bark: () => "Woof!" }), makeSound({ meow: () => "Meow!" }));
