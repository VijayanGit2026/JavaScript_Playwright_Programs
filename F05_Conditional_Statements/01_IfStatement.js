// Program: Demonstrate if statement in JavaScript.
// Concept: This example explains if statement using practical examples.

console.log("===== IF STATEMENT =====\n");

// Example 1: Basic if statement
console.log("Example 1: Basic If Statement");

let age = 25;

if (age >= 18) {
  console.log("You are eligible to vote.");
}

// Example 2: Checking login status
console.log("\nExample 2: Login Status");

let isLoggedIn = true;

if (isLoggedIn) {
  console.log("Login successful.");
}

// Example 3: Checking a number
console.log("\nExample 3: Checking a Positive Number");

let number = 10;

if (number > 0) {
  console.log("The number is positive.");
}

// Example 4: Checking test result
console.log("\nExample 4: Test Result");

let marks = 75;

if (marks >= 50) {
  console.log("Test passed.");
}

// Example 5: Checking browser availability
console.log("\nExample 5: Browser Availability");

let isBrowserAvailable = true;

if (isBrowserAvailable) {
  console.log("Browser is available. Continue automation.");
}

// Notes: If Statement
//
// 1. The if statement is a conditional statement.
//    - It executes a block of code when its condition is true.
//
// 2. Syntax:
//    - if (condition) { statements; }
//
// 3. The condition is evaluated as a Boolean result.
//    - If true, the code block executes.
//    - If false, the code block is skipped.
//
// 4. Curly braces {} define the if statement's code block.
//    - They are recommended even when the block contains one statement.
//
// 5. The condition can use comparison operators.
//    - Examples: >, <, >=, <=, ===, !==.
//
// 6. The condition can also use logical operators.
//    - Examples: &&, ||, !.
//
// 7. JavaScript uses truthy and falsy values in conditions.
//    - Falsy values include false, 0, -0, 0n, "", null, undefined, and NaN.
//    - Other values are generally truthy, including empty arrays and objects.
//
// 8. An if statement can contain multiple statements inside its block.
//
// 9. An if statement does not require an else block.
//    - If the condition is false, execution simply continues after the block.
//
// 10. Common automation use cases:
//     - Checking whether a browser is available.
//     - Checking login status.
//     - Validating test data before an action.
//     - Executing steps only when a condition is satisfied.
