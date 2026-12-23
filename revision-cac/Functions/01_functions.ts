// function sayName() {
//     console.log("Gyanendra");
// }
// sayName()



// const sumNumbers = (a: number, b: number): void => {
//     console.log(a + b);

// }
// sumNumbers(5,5)

// Show welcome message

function wellcomeMessage(username: string) {
    if (!username) {
        return `Please enter ${username}`
    }
    return `Welcome ${username}!!✋`
}

let result = wellcomeMessage("Raju Master")
console.log(result);
