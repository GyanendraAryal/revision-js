// Number
// String
// Boolean

let score = "33"
// console.log(typeof score)
// console.log( score)

let newScore = Number(score)
// console.log(typeof newScore)
// console.log( newScore)
let newStringScore = String(newScore)
// console.log( typeof newStringScore)
// console.log( newStringScore)

// Mixed with string
let originalScore = "234abc"
let neworiginalScore = Number(originalScore)
// console.log(typeof originalScore,originalScore)
// console.log(typeof neworiginalScore,neworiginalScore)

// Null
let myScore = null
// console.log(typeof myScore, myScore)
let newMyScore = Number(myScore)
// console.log(typeof newMyScore, newMyScore)

// undefined
let myNestScore = undefined
console.log(typeof myNestScore, myNestScore)
let newMyNextScore = Number(myNestScore)
console.log(typeof newMyNextScore, newMyNextScore)
