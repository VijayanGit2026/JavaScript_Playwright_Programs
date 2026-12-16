// Program: Demonstrate null data type in JavaScript.
// Concept: This example explains the null data type using
// practical examples.

console.log("===== NULL DATA TYPE =====\n");

// Example 1: Assign null to a variable.
const selectedUser = null;

console.log("===== NULL VALUE =====\n");

console.log("Selected User:", selectedUser);
console.log("Data Type:", typeof selectedUser);

// Example 2: Initialize a variable with null.
let selectedBrowser = null;

console.log("\n===== INITIAL NULL VALUE =====\n");

console.log("Selected Browser:", selectedBrowser);

// Assign a value later.
selectedBrowser = "Chromium";

console.log("\n===== UPDATED VALUE =====\n");

console.log("Selected Browser:", selectedBrowser);
console.log("Data Type:", typeof selectedBrowser);

// Example 3: Check whether a variable is null.
let selectedEnvironment = null;

console.log("\n===== CHECK NULL VALUE =====\n");

console.log("Is Environment Null?", selectedEnvironment === null);

// Example 4: Compare null and undefined.
let testResult;
let testStatus = null;

console.log("\n===== NULL VS UNDEFINED =====\n");

console.log("Test Result:", testResult);
console.log("Test Status:", testStatus);

console.log("Test Result Type:", typeof testResult);
console.log("Test Status Type:", typeof testStatus);

console.log("Is Test Status Null?", testStatus === null);

// Notes: JavaScript Null Data Type
//
// 1. Null is one of the 7 primitive data types in JavaScript.
//
// 2. null represents an intentional absence of a value.
//
// 3. A variable can be explicitly assigned null.
//    Example: let selectedUser = null.
//
// 4. typeof null returns "object" due to historical JavaScript behavior.
//    However, null is a primitive data type, not an object.
//
// 5. Use strict equality (===) to check whether a value is null.
//    Example: selectedUser === null.
//
// 6. null and undefined are different:
//    - null represents an intentional absence of value.
//    - undefined generally indicates a missing or unassigned value.
//
// 7. typeof null returns "object".
//    typeof undefined returns "undefined".
//
// 8. The expression null === undefined returns false.
//    The expression null == undefined returns true because
//    loose equality performs type conversion.
//
// 9. null is commonly used to reset or clear an existing value.
//
// 10. In Playwright automation, null can represent an intentionally
//     empty configuration value or an absent optional value.
