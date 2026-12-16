// Program: Demonstrate variable declaration in JavaScript.
// Concept: Variable declaration creates a named variable that can be used to store data.

console.log("===== VARIABLE DECLARATION =====\n");

// Example 1: Declare a variable using let.
let testName;

console.log("Test Name:", testName);
console.log("Data Type:", typeof testName);

// Example 2: Declare a variable using var.
var browserName;

console.log("\nBrowser Name:", browserName);
console.log("Data Type:", typeof browserName);

// Example 3: Declare multiple variables.
let userName, userAge, testStatus;

console.log("\nUser Name:", userName);
console.log("User Age:", userAge);
console.log("Test Status:", testStatus);

// Example 4: Declare a variable and assign a value later.
let testCount;

testCount = 5;

console.log("\nTest Count:", testCount);

// Notes: JavaScript Variable Declaration
//
// 1. Variable declaration creates a named variable.
//    - A declared variable can be used to store and access data.
//    - JavaScript provides var, let and const keywords.
//
// 2. Declaring a variable without assigning a value:
//    - The variable contains the value undefined.
//    - Example: let testName;
//    - The typeof operator returns "undefined".
//
// 3. Variables can be declared using let.
//    - let is block-scoped.
//    - A let variable can be reassigned.
//    - It cannot be redeclared in the same scope.
//
// 4. Variables can be declared using var.
//    - var is function-scoped or globally scoped.
//    - A var variable can be reassigned.
//    - It can be redeclared in the same scope.
//
// 5. Multiple variables can be declared in one statement.
//    - Separate variable names using commas.
//    - Example: let userName, userAge, testStatus;
//
// 6. Declaration and initialization are different.
//    - Declaration creates the variable.
//    - Initialization assigns its first value.
//    - A value can also be assigned after declaration.
//
// 7. Important rule for const:
//    - A const variable must be initialized when declared.
//    - Example: const browserName = "Chrome";
//    - Declaring const without a value causes a SyntaxError.
//
// 8. In Playwright automation, variables can be declared
//    before assigning values obtained later, such as:
//    - Test results.
//    - Page titles.
//    - URLs.
//    - Values retrieved from web elements.
