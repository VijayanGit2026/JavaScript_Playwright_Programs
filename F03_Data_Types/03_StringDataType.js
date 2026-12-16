// Program: Demonstrate string data type in JavaScript.
// Concept: This example explains the string data type using
// practical examples.

console.log("===== STRING DATA TYPE =====\n");

// Example 1: String using double quotes.
const browserName = "Chromium";

// Example 2: String using single quotes.
const automationTool = "Playwright";

// Example 3: String using template literals.
const programmingLanguage = `JavaScript`;

// Display string values and their data types.
console.log("===== STRING DETAILS =====\n");

console.log("Browser Name:", browserName);
console.log("Data Type:", typeof browserName);

console.log("\nAutomation Tool:", automationTool);
console.log("Data Type:", typeof automationTool);

console.log("\nProgramming Language:", programmingLanguage);
console.log("Data Type:", typeof programmingLanguage);

// Example 4: String containing numbers.
const browserVersion = "120";

console.log("\nBrowser Version:", browserVersion);
console.log("Data Type:", typeof browserVersion);

// Notes: JavaScript String Data Type
//
// 1. String is one of the 7 primitive data types in JavaScript.
//
// 2. A string represents a sequence of characters used for text.
//
// 3. JavaScript supports three ways to create strings:
//    - Single quotes: 'JavaScript'
//    - Double quotes: "JavaScript"
//    - Template literals: `JavaScript`
//
// 4. Template literals support:
//    - Variable interpolation using ${variable}.
//    - Multiline strings.
//    - Expressions inside ${expression}.
//
// 5. Strings can contain letters, numbers, symbols and spaces.
//    Example: "Chromium 120".
//
// 6. A value enclosed in quotes is treated as a string,
//    even when it contains only numbers.
//    Example: "120" is a string, not a number.
//
// 7. Strings are immutable: their individual characters cannot
//    be changed directly after creation.
//
// 8. typeof returns "string" for string values.
//
// 9. String values can be combined using the + operator
//    or template literals.
