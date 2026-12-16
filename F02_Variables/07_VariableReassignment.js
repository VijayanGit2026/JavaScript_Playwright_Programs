// Program: Demonstrate variable reassignment in JavaScript.
// Concept: Variable reassignment means assigning a new value to an already declared variable.

console.log("===== VARIABLE REASSIGNMENT =====\n");

// Example 1: Reassign a string value.
let testName = "Login";

console.log("Initial Test Name:", testName);

testName = "Registration";

console.log("Updated Test Name:", testName);

// Example 2: Reassign a numeric value.
let testCount = 5;

console.log("\nInitial Test Count:", testCount);

testCount = 10;

console.log("Updated Test Count:", testCount);

// Example 3: Reassign a Boolean value.
let isTestPassed = false;

console.log("\nInitial Test Result:", isTestPassed);

isTestPassed = true;

console.log("Updated Test Result:", isTestPassed);

// Example 4: Reassign a value using a calculation.
let totalTests = 10;

console.log("\nInitial Total Tests:", totalTests);

totalTests = totalTests + 5;

console.log("Updated Total Tests:", totalTests);

// Example 5: Demonstrate reassignment with var.
var browserName = "Chrome";

console.log("\nInitial Browser:", browserName);

browserName = "Firefox";

console.log("Updated Browser:", browserName);

// Example 6: Demonstrate that const cannot be reassigned.
const baseURL = "https://example.com";

console.log("\nBase URL:", baseURL);

// The following reassignment would cause a TypeError.
// baseURL = "https://example.org";

// Notes: JavaScript Variable Reassignment
//
// 1. Reassignment means assigning a new value to an existing variable.
//    - The variable must already be declared.
//    - Example: testName = "Registration";
//
// 2. Variables declared with let can be reassigned.
//    - The variable can store a new value.
//    - It can also hold a different data type.
//
// 3. Variables declared with var can be reassigned.
//    - var supports both reassignment and redeclaration.
//
// 4. Variables declared with const cannot be reassigned.
//    - Attempting reassignment causes a TypeError.
//    - A const variable must be initialized when declared.
//
// 5. Reassignment can be performed using assignment operators.
//    - = assigns a new value.
//    - += adds a value and assigns the result.
//    - -= subtracts a value and assigns the result.
//    - *= multiplies a value and assigns the result.
//    - Other compound assignment operators are also available.
//
// 6. Reassignment is different from redeclaration.
//    - Reassignment changes the value of an existing variable.
//    - Redeclaration declares the variable name again.
//    - let and const cannot be redeclared in the same scope.
//
// 7. JavaScript is dynamically typed.
//    - A let or var variable can hold different data types
//      during execution.
//
// 8. Reassignment is useful when values change during execution.
//    - Counters and calculated totals.
//    - Test execution results.
//    - Browser selection.
//    - Values retrieved from web elements.
//
// 9. In Playwright automation, reassignment can be used to update:
//    - Test status.
//    - Retry counters.
//    - Validation results.
//    - Values obtained during test execution.
