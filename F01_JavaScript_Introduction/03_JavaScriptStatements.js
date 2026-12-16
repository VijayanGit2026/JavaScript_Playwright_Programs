// Program: Demonstrate JavaScript statements.
// Concept: A JavaScript statement is an instruction that performs an action in a program.

console.log("===== JAVASCRIPT STATEMENTS =====\n");

// Example 1: Variable declaration statements
const userName = "John";
const userAge = 25;

// Example 2: Output statements
console.log("User Name:", userName);
console.log("User Age:", userAge);

// Example 3: Assignment statement
let testStatus = "Pending";
console.log("\nInitial Test Status:", testStatus);

testStatus = "Passed";
console.log("Updated Test Status:", testStatus);

// Example 4: Conditional statement
if (userAge >= 18) {
  console.log("\nUser is eligible.");
} else {
  console.log("\nUser is not eligible.");
}

// Example 5: Function declaration and function call statements
function displayMessage() {
  console.log("JavaScript statements executed successfully.");
}

displayMessage();

// Example 6: Multiple statements in a code block
{
  const browserName = "Chrome";
  const browserVersion = 120;

  console.log("\nBrowser:", browserName);
  console.log("Browser Version:", browserVersion);
}

// Notes: JavaScript Statements
//
// 1. A statement is an instruction that performs an action in JavaScript.
//
// 2. Common types of JavaScript statements include:
//    - Variable declaration statements.
//    - Assignment statements.
//    - Expression statements.
//    - Conditional statements.
//    - Loop statements.
//    - Function declarations.
//    - Return statements.
//
// 3. Multiple statements can be written on separate lines.
//
// 4. Semicolons (;) are used to terminate statements.
//    - JavaScript can automatically insert semicolons (ASI).
//    - Using semicolons consistently improves code clarity.
//
// 5. A code block groups multiple statements inside curly braces {}.
//
// 6. Statements and expressions are different.
//    - A statement performs an instruction.
//    - An expression produces a value.
//
// 7. Conditional statements control execution based on conditions.
//
// 8. Loop statements execute a block of code repeatedly.
//
// 9. JavaScript executes statements in order unless control-flow
//    statements change the execution sequence.
//
// 10. In Playwright automation, statements are used to:
//     - Declare test data.
//     - Perform browser actions.
//     - Validate application behavior.
//     - Control test execution.
