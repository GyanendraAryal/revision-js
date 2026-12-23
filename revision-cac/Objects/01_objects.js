// Singleton: objects that are created using constructor meaning it can only have one instance not multiple
// eg : Object.create

// objects literals

let mySymbl = Symbol("symbol1"); //have to use [] to use symbol data in objects and to access the value too

const JsUser = {
  name: "Gyanendra",
  age: 23,
  [mySymbl]: "key1",
  email: "gyan@gmail.com",
  is_LoggedIn: true,
  location: "Kathmandu",
  lastLoginDays: ["Sunday", "Monday"],
};
// console.log(JsUser.name);
// console.log(JsUser["age"]);
// console.log(JsUser.email);
// console.log(JsUser.is_LoggedIn);
// console.log(JsUser.location);
// console.log(JsUser.lastLoginDays);
// console.log(JsUser[mySymbl]);
// console.log(typeof(mySymbl));

// JsUser.name = "Hari"
// console.log(JsUser.name);
// Object.freeze(JsUser) // makes the objects read only
// JsUser.name = "Sita"
// console.log(JsUser);

// Functions in Objects

// JsUser.greetings = function () {
//     console.log(`Hello ${JsUser.name}`);
// }
// JsUser.greetings()

// Object assign or flaten:
// let obj1 = { a: 1, b: 2 };
// let obj2 = { c: 3, d: 4 };

// let obj3 = Object.assign({}, obj1, obj2);//boht obj are spread in first empty obj if we dont provide the empty obj those flatten in first object

// Simplest way is to use spread operator(...)

// let obj1 = { a: 1, b: 2 };
// let obj2 = { c: 3, d: 4 };

// let obj3 = { ...obj1, ...obj2 }
// console.log(obj3);


// let obj3 = { ...obj1, ...obj2, d: 6, c: 7 }; to asign value in key
// console.log(obj3);


// Array of objects
// const users = [
//   { id: 1, name: "Gyanendra", location: "Kathmandu", isLoggedIn: true },
//   { id: 2, name: "Hari", location: "Lalitpur", isLoggedIn: false },
//   { id: 3, name: "Sita", location: "Bhaktapur", isLoggedIn: true },
// ];

// console.log(users[0].id);
// console.log(users[0].name);
// console.log(users[0].location);
// console.log(users[0].isLoggedIn);


// console.log(Object.keys(users));
// console.log(Object.values(users));
// console.log(Object.entries(users));
