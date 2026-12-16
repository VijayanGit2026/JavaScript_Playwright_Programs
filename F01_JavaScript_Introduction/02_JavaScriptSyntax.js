// Program: Demonstrate JavaScript syntax.
// Concept: JavaScript syntax refers to the rules used to write valid JavaScript statements and programs.

console.log("===== JAVASCRIPT SYNTAX =====\n");

// Example 1: JavaScript statements
const userName = "John";
const userAge = 25;

console.log("User Name:", userName);
console.log("User Age:", userAge);

// Example 2: Case sensitivity
const firstName = "David";
const FirstName = "Michael";

console.log("\nLowercase Variable:", firstName);
console.log("Uppercase Variable:", FirstName);

// Example 3: String and number values
const browserName = "Chrome";
const timeout = 5000;

console.log("\nBrowser:", browserName);
console.log("Timeout:", timeout);

// Example 4: JavaScript code blocks
if (userAge >= 18) {
  console.log("\nUser is eligible.");
}

// Example 5: JavaScript function syntax
function displayMessage() {
  console.log("JavaScript syntax is easy to learn.");
}

displayMessage();

// Notes: JavaScript Syntax
//
// 1. JavaScript syntax refers to the rules for writing valid JavaScript code.
//
// 2. JavaScript is case-sensitive.
//    - userName and username are different identifiers.
//    - firstName and FirstName are different variables.
//
// 3. JavaScript statements are individual instructions.
//    - Statements are commonly written on separate lines.
//    - A semicolon (;) can terminate a statement.
//    - JavaScript often inserts semicolons automatically (ASI).
//    - Using semicolons consistently is a good practice.
//
// 4. JavaScript uses different types of brackets:
//    - Parentheses (): Function calls and conditions.
//    - Curly braces {}: Code blocks and object literals.
//    - Square brackets []: Arrays and property access.
//
// 5. JavaScript supports different types of values.
//    - Strings: "Hello"
//    - Numbers: 100
//    - Booleans: true and false
//
// 6. Identifiers are names used for variables and functions.
//    - They can contain letters, digits, underscores and dollar signs.
//    - They cannot start with a digit.
//    - Reserved keywords cannot be used as identifiers.
//
// 7. Whitespace and indentation improve code readability.
//    - Spaces and line breaks generally separate code elements.
//    - Consistent indentation makes code easier to maintain.
//
// 8. Code blocks group multiple statements inside curly braces.
//
// 9. JavaScript functions use the function keyword for declarations.
//    - Function names should be meaningful.
//    - Function bodies are enclosed in curly braces.
//
// 10. In Playwright automation, correct JavaScript syntax is essential
//     for writing tests, defining functions and handling browser actions.
