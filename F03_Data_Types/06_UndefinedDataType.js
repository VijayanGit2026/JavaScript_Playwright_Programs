// Program: Demonstrate undefined data type in JavaScript.
// Concept: This example explains the undefined data type using
// practical examples.

console.log("===== UNDEFINED DATA TYPE =====\n");

// Example 1: Declare a variable without assigning a value.
let testResult;

console.log("===== UNINITIALIZED VARIABLE =====\n");

console.log("Test Result:", testResult);
console.log("Data Type:", typeof testResult);

// Example 2: Assign undefined explicitly.
let testStatus = undefined;

console.log("\n===== EXPLICIT UNDEFINED VALUE =====\n");

console.log("Test Status:", testStatus);
console.log("Data Type:", typeof testStatus);

// Example 3: Check whether a variable is undefined.
let browserVersion;

console.log("\n===== CHECK UNDEFINED VALUE =====\n");

console.log("Is Browser Version Undefined?", browserVersion === undefined);

// Example 4: Reassign a value to an undefined variable.
browserVersion = "Chromium 120";

console.log("\n===== ASSIGN VALUE TO VARIABLE =====\n");

console.log("Browser Version:", browserVersion);
console.log("Data Type:", typeof browserVersion);

// Example 5: Compare undefined and null.
let testMessage;
let errorMessage = null;

console.log("\n===== UNDEFINED VS NULL =====\n");

console.log("Test Message:", testMessage);
console.log("Error Message:", errorMessage);

console.log("Test Message Type:", typeof testMessage); //undefined
console.log("Error Message Type:", typeof errorMessage); //object

// Notes: JavaScript Undefined Data Type
//
// 1. Undefined is one of the 7 primitive data types in JavaScript.
//
// 2. A variable declared but not initialized has the value undefined.
//
// 3. undefined can also be assigned explicitly to a variable.
//
// 4. typeof undefined returns "undefined".
//
// 5. A variable with undefined can be assigned another value later.
//
// 6. Use strict equality (===) to check whether a value is undefined.
//    Example: testResult === undefined.
//
// 7. undefined and null are different:
//    - undefined generally indicates a missing or unassigned value.
//    - null represents an intentional absence of value.
//
// 8. typeof null returns "object" due to historical JavaScript behavior.
//    typeof undefined returns "undefined".
//
// 9. A function that does not explicitly return a value returns undefined.
//
// 10. Accessing a missing object property returns undefined.
//
// 11. In Playwright automation, undefined may occur when accessing
//     a missing property or an optional configuration value.
