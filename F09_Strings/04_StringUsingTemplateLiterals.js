// Program: String Using Template Literals
// Concept: Creating strings using backticks and embedding variables with interpolation

console.log("===== String Using Template Literals =====\n");

// Example 1: Creating a simple string
let language = `JavaScript`;

console.log("Language:", language);

// Example 2: Embedding a variable using interpolation
let testName = "Login";
//Template literals support string interpolation
console.log(`\nTest Name: ${testName}`);

// Example 3: Embedding multiple variables
let browserName = "Chrome";
let testStatus = "Passed";

console.log(`\nBrowser: ${browserName}`);
console.log(`Test Status: ${testStatus}`);

// Example 4: Embedding expressions
let num1 = 10;
let num2 = 20;

console.log(`\nSum: ${num1 + num2}`);
console.log(`Product: ${num1 * num2}`);

// Example 5: Multiline string
let message = `Welcome to JavaScript
Learn strings using template literals
Practice Playwright automation`;

console.log("\nMultiline Message:\n" + message);

// Example 6: Using a function inside interpolation
function getTestStatus() {
  return "Passed";
}

console.log(`\nCurrent Test Status: ${getTestStatus()}`);

// Example 7: Comparing template literals with regular strings
let singleQuoteString = 'Hello';
let doubleQuoteString = "Hello";
let templateLiteralString = `Hello`;

console.log("\nSingle Quote:", singleQuoteString);
console.log("Double Quote:", doubleQuoteString);
console.log("Template Literal:", templateLiteralString);

console.log(
  "All Strings Equal:",
  singleQuoteString === doubleQuoteString &&
  doubleQuoteString === templateLiteralString
);

// Notes: String Using Template Literals
//
// 1. Template literals use backticks (`) instead of single or double quotes.
//    - Example: let language = `JavaScript`;
//    - They create primitive string values.
//
// 2. Template literals support string interpolation.
//    - Syntax: `${expression}`
//    - Variables and expressions can be embedded inside a string.
//    - Example: `Hello ${userName}`.
//
// 3. Expressions inside interpolation are evaluated.
//    - Example: `${10 + 20}` produces "30" inside the string.
//    - Function calls can also be used inside interpolation.
//
// 4. Template literals support multiline strings.
//    - Line breaks can be included directly inside the backticks.
//    - Regular single-quoted and double-quoted strings require escape sequences
//      such as \n to represent line breaks.
//
// 5. Template literals can contain single and double quotes without escaping them.
//    - Example: `It's a "JavaScript" string`.
//
// 6. Template literals still produce strings.
//    - typeof `Hello` returns "string".
//    - Interpolation converts the embedded expression into string content.
//
// 7. Template literals are useful in Playwright automation.
//    - Building dynamic URLs, messages and test descriptions.
//    - Example: `https://example.com/users/${userId}`.
//
// 8. Template literals do not automatically escape HTML or other untrusted input.
//    - Avoid treating interpolated user input as safe HTML.
