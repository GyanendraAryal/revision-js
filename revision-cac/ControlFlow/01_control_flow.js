// IF
// some comparision operatiors:
//   <, <= , > ,>=, !=,==,===,=

// if (3 != 2) {
//   console.log("I'm inside if statement.");
// }

const userLoggedIn = true;
const debitCard = false;
if (userLoggedIn && debitCard) {
  console.log("Deducted $20 dollars from your account");
} else {
  console.log("Debit card and Login is required");
}
