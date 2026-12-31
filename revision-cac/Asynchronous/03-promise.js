// const promiseOne = Promise()
// console.log(promiseOne);

// const promiseTwo = new Promise((resolve, reject) => {
//   setTimeout(() => {
//       console.log("I'm from promise two");
//     //   resolve()
//       reject()
//   }, 1000);
// });
// console.log("Promise Two: ", promiseTwo);
// promiseTwo
//   .then(() => {
//     console.log("I'm resolved");
//   })
//   .catch((error) => {
//     console.log("Promise two is rejected",error);
//   });

// let userData = { name: "John Doe", age: 25, contact: "9100000000" };
// // let userData = false
// const promiseThree = new Promise((resolve, reject) => {
//   setTimeout(() => {
//     if (userData) {
//       resolve(userData);
//     } else {
//       reject({
//         message: "Couldn't fetch user data",
//         status: "400 BAD_REQUEST",
//       });
//     }
//   },2000);
// });
// promiseThree
//   .then((data) => {
//     console.log("Promise resolved", data);
//     // console.log(data.name);
//     // console.log(data.age);
//     // console.log(data.contact);
//   })
//   .catch((error) => {
//     console.log("Promise rejected ", error);
//   });

// Using async await to handle promise

// let userData = { name: "John Doe", age: 25, contact: "9100000000" };
// let userData = false;
// const promiseThree = new Promise((resolve, reject) => {
//   setTimeout(() => {
//     if (userData) {
//       resolve(userData);
//     } else {
//       reject({
//         message: "Couldn't fetch user data",
//         status: "400 BAD_REQUEST",
//       });
//     }
//   }, 2000);
// });

// let handlePromiseThree = async () => {
//   try {
//     const response = await promiseThree;
//     console.log(response);
//   } catch (error) {
//     console.log(error);
//   }
// };
// handlePromiseThree();

// let fetchUsers = async () => {
//   try {
//     const users = await fetch("https://jsonplaceholder.typicode.com/users");
//     const response = await users.json();
//     return response;
//   } catch (error) {
//     console.log(error);
//   }
// };

// let promiseOne = new Promise((resolve, reject) => {
//   //   const users = fetchUsers()
//   const users = false;
//   if (users) {
//     resolve(users);
//   } else {
//     reject({ message: "Promise rejected!!" });
//   }
// });
// promiseOne
//   .then((data) => {
//     console.log(data);
//   })
//   .catch((error) => {
//     console.log(error);
//   });

fetch("https://jsonplaceholder.typicode.com/users")
  .then((data) => {
    const users = data.json();
    return users;
  })
  .then((users) => {
    console.log(users);
  })
  .catch((error) => {
    console.log(error);
  })
  .finally(() => {
    console.log("Promise is either resolved or rejected!!");
  });
