// Program: String Declaration
// Concept: Declaring string variables using let, const and var

console.log("===== String Declaration =====\n");

// Example 1: Declaring a string using let
let testName;
testName = "Login";

console.log("Using let:", testName);

// Example 2: Declaring and initializing a string using let
let browserName = "Chrome";

console.log("\nBrowser Name:", browserName);

// Example 3: Declaring a string using const
const userName = "Tester";

console.log("\nUsing const:", userName);

// Example 4: Declaring a string using var
var testStatus = "Passed";

console.log("\nUsing var:", testStatus);

// Example 5: Declaring multiple string variables
let firstName = "John";
let lastName = "Smith";
let city = "Chennai";

console.log("\nFirst Name:", firstName);
console.log("Last Name:", lastName);
console.log("City:", city);

// Example 6: Checking string data types
console.log("\nData Types:");
console.log(typeof testName);
console.log(typeof browserName);
console.log(typeof userName);
console.log(typeof testStatus);

// Notes: String Declaration
//
// 1. A variable can be declared to store a string value.
//    - let testName;
//    - const userName = "Tester";
//    - var browserName = "Chrome".
//
// 2. JavaScript provides three variable declaration keywords.
//    - var: Function-scoped and can be redeclared.
//    - let: Block-scoped and can be reassigned.
//    - const: Block-scoped and cannot be reassigned.
//
// 3. A string variable can be declared first and initialized later.
//    - Example: let testName;
//    - Assign a value later: testName = "Login".
//    - A variable declared with const must be initialized during declaration.
//
// 4. Strings must be enclosed in quotation marks.
//    - Single quotes: 'JavaScript'
//    - Double quotes: "JavaScript"
//    - Template literals: `JavaScript`.
//
// 5. Multiple variables can be declared separately or in one declaration.
//    - Example: let firstName = "John", lastName = "Smith".
//    - Separate declarations are often easier to read.
//
// 6. Use typeof to check the data type.
//    - typeof "Hello" returns "string".
//
// 7. Recommended practice.
//    - Prefer const when the variable will not be reassigned.
//    - Use let when reassignment is required.
//    - Avoid var in modern JavaScript unless there is a specific reason.
