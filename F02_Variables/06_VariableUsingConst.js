// Program: Demonstrate variable declaration and usage with const in JavaScript.
// Concept: The const keyword is used to declare block-scoped variables that cannot be reassigned.

console.log("===== VARIABLE USING CONST =====\n");

// Example 1: Declare and initialize a variable using const.
const testName = "Login";

console.log("Test Name:", testName);

// Example 2: Declare const variables with different data types.
const browserName = "Chrome";
const testCount = 5;
const isTestPassed = true;

console.log("\nBrowser Name:", browserName);
console.log("Test Count:", testCount);
console.log("Test Passed:", isTestPassed);

// Example 3: Demonstrate that const cannot be reassigned.
const baseURL = "https://example.com";

console.log("\nInitial Base URL:", baseURL);

// The following reassignment would cause a TypeError.
// baseURL = "https://example.org";

// Example 4: Demonstrate block scope.
if (true) {
  const testStatus = "Completed";

  console.log("\nTest Status inside block:", testStatus);
}

// The following line would cause a ReferenceError
// because testStatus is declared inside the if block.
// console.log("Test Status outside block:", testStatus);

// Example 5: Demonstrate that const object properties can be modified.
const testDetails = {
  browser: "Chrome",
  status: "Started",
};

testDetails.status = "Passed";

console.log("\nTest Details:", testDetails);

// Notes: JavaScript const Keyword
//
// 1. const is a keyword used to declare variables.
//    - It is one of the three variable declaration keywords.
//    - The other two are var and let.
//
// 2. const is block-scoped.
//    - A variable is accessible only inside the block where
//      it is declared.
//    - Examples include if, for, while and standalone blocks.
//
// 3. A const variable must be initialized when declared.
//    - Example: const browserName = "Chrome";
//    - Declaring const without an initial value causes a SyntaxError.
//
// 4. const does not allow reassignment.
//    - A new value cannot be assigned to the same const variable.
//    - Reassignment causes a TypeError.
//
// 5. const does not allow redeclaration in the same scope.
//    - Declaring the same variable name again in the same scope
//      causes a SyntaxError.
//
// 6. const is hoisted but remains in the Temporal Dead Zone (TDZ).
//    - It cannot be accessed before its declaration is evaluated.
//    - Accessing it in the TDZ causes a ReferenceError.
//
// 7. const does not make objects or arrays immutable.
//    - Object properties can be added, updated or deleted.
//    - Array elements can be changed.
//    - The variable binding itself cannot be reassigned.
//
// 8. const is generally preferred when reassignment is not required.
//    - It helps prevent accidental reassignment.
//    - Use let when a variable needs a new value.
//
// 9. In Playwright automation, const is commonly used for:
//    - Base URLs.
//    - Locators.
//    - Browser configuration.
//    - Test data that should not be reassigned.
//    - Objects and arrays whose bindings should remain unchanged.
