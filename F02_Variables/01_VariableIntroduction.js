// Program: Demonstrate variable introduction in JavaScript.
// Concept: Variables are used to store and manage data in JavaScript programs.

console.log("===== VARIABLE INTRODUCTION =====\n");

// Example 1: Declare a variable and assign a value.
let testName = "Login";

// Display the variable value.
console.log("Test Name:", testName);

// Example 2: Store different types of values.
let browserName = "Chrome";
let testCount = 5;
let isTestPassed = true;

console.log("\nBrowser Name:", browserName);
console.log("Test Count:", testCount);
console.log("Test Passed:", isTestPassed);

// Example 3: Reuse a variable.
let testStatus = "Started";

console.log("\nInitial Test Status:", testStatus);

testStatus = "Completed";

console.log("Updated Test Status:", testStatus);

// Notes: JavaScript Variables
//
// 1. Variables are named containers used to store data.
//    - They allow values to be stored and reused.
//    - They make programs easier to manage and maintain.
//
// 2. JavaScript provides three keywords to declare variables:
//    - var: Function-scoped or globally scoped.
//    - let: Block-scoped and can be reassigned.
//    - const: Block-scoped and cannot be reassigned.
//
// 3. Variable declaration and initialization:
//    - Declaration creates a variable.
//    - Initialization assigns its first value.
//    - Example: let testName = "Login";
//
// 4. Variables can store different types of data.
//    - Strings: "Chrome"
//    - Numbers: 5
//    - Booleans: true or false
//    - Objects and arrays can also be stored in variables.
//
// 5. Variables declared with let or var can be reassigned.
//    - Example: testStatus = "Completed";
//    - A const variable cannot be reassigned.
//
// 6. JavaScript is dynamically typed.
//    - A variable can hold values of different data types
//      during program execution.
//
// 7. Variable names are case-sensitive.
//    - testName and TestName are different variables.
//
// 8. In Playwright automation, variables are used to store:
//    - Test names and test data.
//    - Browser names and URLs.
//    - Usernames and passwords.
//    - Expected results and test statuses.
