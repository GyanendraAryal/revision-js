// const constVAl = Object.getOwnPropertyDescriptor(Math, "PI")
// console.log(constVAl);

const chai = {
  name: "masala tea",
  price: 40,
  isAvailable: true,
};
const descriptor = Object.getOwnPropertyDescriptor(chai, "name");
console.log(descriptor);

const discripted = Object.defineProperty(chai, "name", {
  value: "ginger tea",
  writable: false,
  enumerable: false,
  configurable: false,
});
console.log(discripted);
console.log(Object.getOwnPropertyDescriptor(discripted, "name"));

