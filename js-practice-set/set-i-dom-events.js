// Set I: DOM and events
// Open set-i-dom-events.html in a browser. Everything here runs in the browser, not in node.

// I1. Counter
// Clicking #inc adds 1 to #count. The count must never go below 0.
// (Add a "decrement" button in the HTML if you want to test the lower bound.)
const incButton = document.getElementById("inc");
const countSpan = document.getElementById("count");
// your code here

// I2. Live fruit filter
// Render the fruits below into #fruitList as <li> items.
// As the user types into #search, show only fruits whose name contains the text (case-insensitive).
const fruits = ["Apple", "Banana", "Mango", "Orange", "Pineapple", "Grapes"];
// your code here

// I3. Email validation
// When #validate is clicked, check #email with a regular expression.
// Write "Valid email" or "Invalid email" into #emailMessage.
const validateButton = document.getElementById("validate");
const emailInput = document.getElementById("email");
const emailMessage = document.getElementById("emailMessage");
// your code here

// I4. Event delegation
// Attach ONE click listener to #todoList. Clicking an <li> removes that <li>.
// Do not attach a listener to each <li> separately.
const todoList = document.getElementById("todoList");
// your code here
