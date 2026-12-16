// Program: Demonstrate multiple conditions in JavaScript.
// Concept: This example explains multiple conditions using practical examples.

console.log("===== MULTIPLE CONDITIONS =====\n");

// Example 1: Using AND (&&)
console.log("Example 1: AND Operator");

let age = 25;
let hasLicense = true;

if (age >= 18 && hasLicense === true) {
  console.log("You are eligible to drive.");
} else {
  console.log("You are not eligible to drive.");
}

// Example 2: Using OR (||)
console.log("\nExample 2: OR Operator");

let isAdmin = false;
let isManager = true;

if (isAdmin || isManager) {
  console.log("Access granted.");
} else {
  console.log("Access denied.");
}

// Example 3: Using NOT (!)
console.log("\nExample 3: NOT Operator");

let isBlocked = false;

if (!isBlocked) {
  console.log("User is allowed to access the application.");
} else {
  console.log("User is blocked.");
}

// Example 4: Combining AND and OR
console.log("\nExample 4: Combining AND and OR");

let isLoggedIn = true;
let hasPermission = false;
let isGuest = true;

if (isLoggedIn && (hasPermission || isGuest)) {
  console.log("User can access the page.");
} else {
  console.log("User cannot access the page.");
}

// Example 5: Multiple conditions using comparison operators
console.log("\nExample 5: Multiple Comparisons");

let marks = 85;

if (marks >= 75 && marks <= 100) {
  console.log("Grade: Distinction.");
} else {
  console.log("Grade: Other category.");
}

// Notes: Multiple Conditions
//
// 1. Multiple conditions allow JavaScript to evaluate more than one
//    requirement in a decision.
//
// 2. The logical AND operator (&&) returns true only when both
//    conditions are truthy.
//    - Example: age >= 18 && hasLicense.
//
// 3. The logical OR operator (||) returns true when at least one
//    condition is truthy.
//    - Example: isAdmin || isManager.
//
// 4. The logical NOT operator (!) reverses a value's truthiness.
//    - Example: !false returns true.
//    - Example: !true returns false.
//
// 5. Parentheses can group conditions.
//    - Example: isLoggedIn && (hasPermission || isGuest).
//    - Parentheses make the intended evaluation order clear.
//
// 6. Comparison operators can be combined with logical operators.
//    - Examples: >=, <=, ===, !==, >, <.
//
// 7. Logical operators use short-circuit evaluation.
//    - && stops when it encounters a falsy operand.
//    - || stops when it encounters a truthy operand.
//    - ! evaluates the truthiness of its operand.
//
// 8. The logical operators && and || can return operand values,
//    not necessarily Boolean values.
//    - Conditions in if statements use their truthiness.
//
// 9. Common automation use cases:
//    - Checking login status and user permissions.
//    - Validating multiple form fields.
//    - Checking browser and application availability.
//    - Controlling test execution based on multiple requirements.
