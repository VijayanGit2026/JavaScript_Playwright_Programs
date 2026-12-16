// Program: Demonstrate variable initialization in JavaScript.
// Concept: Variable initialization means assigning the first value to a declared variable.

console.log("===== VARIABLE INITIALIZATION =====\n");

// Example 1: Initialize a variable using let.
let testName = "Login";

console.log("Test Name:", testName);

// Example 2: Initialize a variable using var.
var browserName = "Chrome";

console.log("Browser Name:", browserName);

// Example 3: Initialize a variable using const.
const baseURL = "https://example.com";

console.log("Base URL:", baseURL);

// Example 4: Initialize variables with different data types.
let testCount = 5;
let isTestPassed = true;
let testStatus = "Completed";

console.log("\nTest Count:", testCount);
console.log("Test Passed:", isTestPassed);
console.log("Test Status:", testStatus);

// Example 5: Declare first and initialize later.
let userName;

userName = "John";

console.log("\nUser Name:", userName);

// Notes: JavaScript Variable Initialization
//
// 1. Initialization means assigning the first value to a variable.
//    - Example: let testName = "Login";
//    - The variable is declared and initialized in one statement.
//
// 2. Declaration and initialization are different.
//    - Declaration creates the variable.
//    - Initialization assigns its first value.
//    - A variable can be declared first and initialized later.
//
// 3. JavaScript supports three variable declaration keywords:
//    - var: Function-scoped or globally scoped.
//    - let: Block-scoped.
//    - const: Block-scoped.
//
// 4. Initialization rules:
//    - var can be declared without an initial value.
//    - let can be declared without an initial value.
//    - const must be initialized when declared.
//    - A const variable cannot be reassigned later.
//
// 5. Variables can be initialized with different data types.
//    - String: "Login"
//    - Number: 5
//    - Boolean: true or false
//    - Object: { browser: "Chrome" }
//    - Array: ["Chrome", "Firefox"]
//
// 6. JavaScript is dynamically typed.
//    - A variable's data type is determined by its current value.
//    - A let or var variable can later hold a different data type.
//
// 7. Initialization helps provide meaningful starting values.
//    - It avoids unintended undefined values.
//    - It makes program logic easier to understand.
//
// 8. In Playwright automation, variables are commonly initialized
//    with:
//    - Base URLs.
//    - Browser names.
//    - Test data.
//    - Expected results.
//    - Timeout values.
