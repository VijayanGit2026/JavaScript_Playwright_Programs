// Program: Demonstrate variable declaration and usage with var in JavaScript.
// Concept: The var keyword is used to declare function-scoped or globally scoped variables.

console.log("===== VARIABLE USING VAR =====\n");

// Example 1: Declare and initialize a variable using var.
var testName = "Login";

console.log("Test Name:", testName);

// Example 2: Reassign a var variable.
var browserName = "Chrome";

console.log("\nInitial Browser:", browserName);

browserName = "Firefox";

console.log("Updated Browser:", browserName);

// Example 3: Redeclare a var variable in the same scope.
var testCount = 5;

console.log("\nInitial Test Count:", testCount);

var testCount = 10;

console.log("Redeclared Test Count:", testCount);

// Example 4: Demonstrate function scope.
function displayTestDetails() {
  var testStatus = "Passed";

  console.log("\nTest Status:", testStatus);
}

displayTestDetails();

// Example 5: Demonstrate that var is not block-scoped.
if (true) {
  var testResult = "Successful";
}

console.log("\nTest Result:", testResult);

// Notes: JavaScript var Keyword
//
// 1. var is a keyword used to declare variables.
//    - It is one of the three variable declaration keywords.
//    - The other two are let and const.
//
// 2. var is function-scoped.
//    - A variable declared inside a function is accessible
//      throughout that function.
//    - It cannot be accessed outside the function.
//
// 3. var is not block-scoped.
//    - Variables declared inside if, for or while blocks
//      can be accessed outside those blocks.
//    - They remain limited by their function or global scope.
//
// 4. var supports reassignment.
//    - An existing var variable can be assigned a new value.
//    - Example: browserName = "Firefox";
//
// 5. var supports redeclaration in the same scope.
//    - The same variable name can be declared more than once.
//    - Redeclaration does not create a separate variable.
//
// 6. var is hoisted.
//    - Its declaration is processed before code execution.
//    - It is initialized with undefined.
//    - Accessing it before its declaration line does not
//      cause a ReferenceError, but its value is undefined.
//
// 7. var can be declared without initialization.
//    - Its value is undefined until a value is assigned.
//
// 8. var behavior depends on where it is declared.
//    - At the top level of a classic browser script, var creates
//      a property on the global object.
//    - Top-level var in a JavaScript module does not create
//      a global object property.
//
// 9. var is generally less preferred in modern JavaScript.
//    - let is preferred when reassignment is required.
//    - const is preferred when reassignment is not required.
//
// 10. In Playwright automation, var can be encountered in:
//     - Older JavaScript code.
//     - Legacy automation projects.
//     - Existing helper functions.
//     - Older test frameworks and scripts.
