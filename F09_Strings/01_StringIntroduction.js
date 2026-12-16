// Program: String Introduction
// Concept: Understanding strings in JavaScript

console.log("===== String Introduction =====\n");

// Example 1: Storing a string
let testName = "Login";
console.log("Test Name:", testName);

// Example 2: Storing different string values
let browserName = "Chrome";
let userName = "Tester";
let testStatus = "Passed";

console.log("\nBrowser Name:", browserName);
console.log("User Name:", userName);
console.log("Test Status:", testStatus);

// Example 3: String containing numbers
let mobileNumber = "9876543210";
console.log("\nMobile Number:", mobileNumber);

// Example 4: String containing special characters
let message = "Welcome to JavaScript!";
console.log("\nMessage:", message);

// Example 5: Checking the data type
console.log("\nData Type:", typeof testName);

// Example 6: Updating a string variable
testName = "Search";
console.log("\nUpdated Test Name:", testName);

// Notes: String Introduction
//
// 1. A string is a primitive data type in JavaScript used to store text.
//    - Examples: "Hello", "JavaScript", "Login".
//    - Strings can contain letters, numbers, spaces and special characters.
//
// 2. JavaScript provides three ways to create strings.
//    - Single quotes: 'Hello'
//    - Double quotes: "Hello"
//    - Template literals: `Hello`
//
// 3. Strings are primitive values.
//    - Strings are immutable, meaning their characters cannot be changed directly.
//    - String operations produce a new string rather than modifying the original.
//
// 4. JavaScript is dynamically typed.
//    - A variable can hold a string value and later hold another data type.
//    - Use typeof to check the data type.
//    - Example: typeof "Hello" returns "string".
//
// 5. Numbers stored inside quotation marks are treated as strings.
//    - Example: "100" is a string.
//    - Example: 100 is a number.
//
// 6. Strings are commonly used in Playwright automation.
//    - Storing test names, URLs, usernames and passwords.
//    - Defining expected page titles and messages.
//    - Validating text displayed on web pages.
