// Topic: Interfaces vs. Type Aliases
// Run with: bun 01-vanilla-js/02_interfaces_and_types.ts

// TODO 1: Create an `interface` named `Product` with:
// - id: number
// - title: string
// - price: number
// - inStock: boolean

// TODO 2: Create a `type` alias named `ID` that can be either a string or a number

// TODO 3: Create an interface `DigitalProduct` that extends `Product` and adds:
// - downloadUrl: string
// - fileSizeMB: number

// TODO 4: Type the `sampleBook` object below using `DigitalProduct`
const sampleBook = {
  id: 101,
  title: "Clean Code in TS",
  price: 29.99,
  inStock: true,
  downloadUrl: "https://example.com/book.pdf",
  fileSizeMB: 14.5,
};

console.log(sampleBook);
