// console.log("I'm inside prototype");

let objectt1 = {
  contact: "9800000000",
  address: "multiverse",
};

let object = {
  name: "Ravi",
  city: "catmandu",
  score: 50,
};
// console.log(object);
// console.log(object.__proto__);

// Never to do this, affects performance optimization
object.__proto__ = objectt1;
console.log(object.__proto__);
console.log(object.name);
console.log(object.city);
console.log(object.score);
console.log(object.contact);
console.log(object.address);
// console.log(object.__proto__.__proto__);
