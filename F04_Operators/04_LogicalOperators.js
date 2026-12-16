// Program: Demonstrate logical operators in JavaScript.
// Concept: This example explains logical operators using a practical, beginner-friendly example.

console.log("===== LOGICAL OPERATORS =====\n");

// Example 1: Logical AND operator (&&).

console.log("===== LOGICAL AND OPERATOR =====");

const isLoggedIn = true;
const hasPermission = true;

console.log("Is Logged In:", isLoggedIn);
console.log("Has Permission:", hasPermission);
console.log("Access Granted:", isLoggedIn && hasPermission);

// Example 2: Logical OR operator (||).

console.log("\n===== LOGICAL OR OPERATOR =====");

const isAdmin = false;
const isManager = true;

console.log("Is Admin:", isAdmin);
console.log("Is Manager:", isManager);
console.log("Can Manage Users:", isAdmin || isManager);

// Example 3: Logical NOT operator (!).

console.log("\n===== LOGICAL NOT OPERATOR =====");

const isBlocked = false;

console.log("Is Blocked:", isBlocked);
console.log("Is Not Blocked:", !isBlocked);

// Example 4: Combine multiple logical operators.

console.log("\n===== COMBINED LOGICAL OPERATORS =====");

const userAge = 25;
const hasValidAccount = true;
const isAccountSuspended = false;

const canAccessApplication =
  userAge >= 18 && hasValidAccount && !isAccountSuspended;

console.log("User Age:", userAge);
console.log("Has Valid Account:", hasValidAccount);
console.log("Is Account Suspended:", isAccountSuspended);
console.log("Can Access Application:", canAccessApplication);

// Example 5: Logical operators with conditions.

console.log("\n===== LOGICAL OPERATORS WITH CONDITIONS =====");

const testPassed = true;
const browserLaunched = true;

if (testPassed && browserLaunched) {
  console.log("Automation test completed successfully.");
} else {
  console.log("Automation test failed.");
}

// Notes: Logical Operators
//
// 1. Logical operators combine or reverse Boolean conditions.
//
// 2. JavaScript has 3 main logical operators:
//    - AND (&&)
//    - OR (||)
//    - NOT (!)
//
// 3. Logical AND operator (&&):
//    - Returns the right operand if the left operand is truthy.
//    - Otherwise, returns the left operand.
//    - Both conditions must be truthy for a combined condition
//      to be satisfied.
//    - Example: true && true returns true.
//
// 4. Logical OR operator (||):
//    - Returns the left operand if it is truthy.
//    - Otherwise, returns the right operand.
//    - At least one condition must be truthy for a combined
//      condition to be satisfied.
//    - Example: false || true returns true.
//
// 5. Logical NOT operator (!):
//    - Reverses the truthiness of a value.
//    - A truthy value becomes false.
//    - A falsy value becomes true.
//    - Example: !true returns false.
//
// 6. Logical AND and OR use short-circuit evaluation.
//    - && does not evaluate the right operand when the left is falsy.
//    - || does not evaluate the right operand when the left is truthy.
//
// 7. Logical operators do not always return Boolean values.
//    - They can return one of their original operands.
//    - Use Boolean() when an explicit Boolean result is required.
//
// 8. Falsy values include:
//    false, 0, -0, 0n, "", null, undefined, and NaN.
//    All other values are truthy.
//
// 9. Logical operators are commonly used in if statements,
//    validation conditions, and access-control checks.
//
// 10. Playwright tests use logical operators to combine
//     test conditions, login checks, and validation results.
