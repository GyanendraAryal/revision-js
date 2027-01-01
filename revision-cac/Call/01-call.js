function SetUsername(username) {
  //complex DB calls
  this.username = username;
}

function createUser(username, email, password) {
  //SetUsername(username);the problem is this wont hold reference after exucution so to hold reference we have to call this function using ".call"
  SetUsername.call(this, username); //have to pass "this" the "this" in SetUsername is only for readonly purpose
  this.email = email;
  this.password = password;
}

const user = new createUser("Gyanendra", "aryal@gmail.com", "pass");
console.log(user);
