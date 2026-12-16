// Program: Demonstrate JavaScript comments.
// Concept: Comments are used to explain code, improve readability and document JavaScript programs.

console.log("===== JAVASCRIPT COMMENTS =====\n");

// Example 1: Single-line comment
// This is a single-line comment.
console.log("Single-line comment demonstrated.");

/*
Example 2: Multi-line comment

This is a multi-line comment.
It can contain multiple lines of explanation.
*/
console.log("Multi-line comment demonstrated.");

// Example 3: Comments explaining variables
const userName = "John"; // Stores the user name.
const userAge = 25; // Stores the user age.

console.log("\nUser Name:", userName);
console.log("User Age:", userAge);

// Example 4: Comments explaining a function
// This function displays a welcome message.
function greetUser() {
  console.log("Welcome to JavaScript.");
}

greetUser();

// Example 5: Temporarily disabling code using a comment
const browserName = "Chrome";

// console.log("Browser:", browserName);

console.log("\nBrowser:", browserName);

// Notes: JavaScript Comments
//
// 1. Comments are explanatory text written inside JavaScript code.
//    - They improve readability and maintainability.
//    - They are ignored during normal JavaScript execution.
//
// 2. JavaScript supports two main types of comments:
//
//    a. Single-line comments:
//       - Begin with two forward slashes (//).
//       - Continue until the end of the line.
//       - Ctrl + / : Toggle line comment.
//
//    b. Multi-line comments:
//       - Begin with /*.
//       - End with */.
//       - Can span multiple lines.
//       - Shift + Alt + A : Toggle block comment.
//
// 3. Comments can be written:
//    - Before a statement.
//    - Beside a statement.
//    - Above a function or code block.
//
// 4. Comments can temporarily disable code.
//    - This is sometimes called commenting out code.
//    - The disabled code is not executed.
//
// 5. Good commenting practices:
//    - Explain why complex code is written.
//    - Use meaningful and accurate descriptions.
//    - Avoid unnecessary comments.
//    - Update comments when the related code changes.
//
// 6. JavaScript comments do not create documentation automatically.
//
// 7. In Playwright automation, comments can be used to:
//    - Test scenarios.
//    - Browser actions.
//    - Test data.
//    - Validation steps.
//    - Complex automation logic.
