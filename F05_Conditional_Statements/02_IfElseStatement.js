// Program: Demonstrate if else statement in JavaScript.
// Concept: This example explains if else statement using practical examples.

console.log("===== IF ELSE STATEMENT =====\n");

// Example 1: Basic if else statement
console.log("Example 1: Basic If Else Statement");

let age = 16;

if (age >= 18) {
  console.log("You are eligible to vote.");
} else {
  console.log("You are not eligible to vote.");
}

// Example 2: Checking login status
console.log("\nExample 2: Login Status");

let isLoggedIn = false;

if (isLoggedIn) {
  console.log("Login successful.");
} else {
  console.log("Please enter your login details.");
}

// Example 3: Checking even or odd number
console.log("\nExample 3: Even or Odd");

let number = 7;

if (number % 2 === 0) {
  console.log("The number is even.");
} else {
  console.log("The number is odd.");
}

// Example 4: Checking test result
console.log("\nExample 4: Test Result");

let marks = 40;

if (marks >= 50) {
  console.log("Test passed.");
} else {
  console.log("Test failed.");
}

// Example 5: Browser availability
console.log("\nExample 5: Browser Availability");

let isBrowserAvailable = false;

if (isBrowserAvailable) {
  console.log("Browser is available.");
} else {
  console.log("Browser is not available.");
}

// Notes: If Else Statement
//
// 1. The if...else statement is used for two-way decision making.
//
// 2. Syntax:
//    - if (condition) { statements; }
//    - else { statements; }
//
// 3. The if block executes when the condition is true.
//    - The else block executes when the condition is false.
//
// 4. Exactly one of the two blocks executes.
//    - Both blocks are not executed in the same if...else statement.
//
// 5. The else keyword does not require a condition.
//    - It handles the false outcome of the if condition.
//
// 6. Conditions can use comparison operators.
//    - Examples: >, <, >=, <=, ===, !==.
//
// 7. Conditions can also use logical operators.
//    - Examples: &&, ||, !.
//
// 8. JavaScript evaluates conditions using truthy and falsy values.
//    - Falsy values include false, 0, -0, 0n, "", null, undefined, and NaN.
//    - Empty arrays and empty objects are truthy.
//
// 9. Curly braces {} define the blocks of code.
//    - Using braces is recommended even for single statements.
//
// 10. Common automation use cases:
//     - Checking login success or failure.
//     - Checking whether a browser is available.
//     - Validating test results.
//     - Choosing an action based on a condition.
