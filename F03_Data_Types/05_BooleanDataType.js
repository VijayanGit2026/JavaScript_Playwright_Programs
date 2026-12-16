
// Program: Demonstrate Boolean data type in JavaScript.
// Concept: This example explains the Boolean data type using
// practical examples.

console.log("===== BOOLEAN DATA TYPE =====\n");

// Example 1: Boolean true.
const isLoggedIn = true;

// Example 2: Boolean false.
const isBlocked = false;

// Display Boolean values and their data types.
console.log("===== BOOLEAN DETAILS =====\n");

console.log("Is Logged In:", isLoggedIn);
console.log("Data Type:", typeof isLoggedIn);

console.log("\nIs Blocked:", isBlocked);
console.log("Data Type:", typeof isBlocked);

// Example 3: Boolean values using comparison operators.
const minimumAge = 18;
const userAge = 25;

const isEligible = userAge >= minimumAge;

console.log("\n===== BOOLEAN USING COMPARISON =====\n");

console.log("User Age:", userAge);
console.log("Minimum Age:", minimumAge);
console.log("Is Eligible:", isEligible);
console.log("Data Type:", typeof isEligible);

// Example 4: Boolean values using logical operators.
const hasUsername = true;
const hasPassword = true;

const canLogin = hasUsername && hasPassword;

console.log("\n===== BOOLEAN USING LOGICAL OPERATORS =====\n");

console.log("Has Username:", hasUsername);
console.log("Has Password:", hasPassword);
console.log("Can Login:", canLogin);

// Notes: JavaScript Boolean Data Type
//
// 1. Boolean is one of the 7 primitive data types in JavaScript.
//
// 2. Boolean has only two possible values:
//    - true
//    - false
//
// 3. Boolean values are commonly used in conditions,
//    decision-making and logical operations.
//
// 4. Comparison operators return Boolean values:
//    - Equal to (===)
//    - Not equal to (!==)
//    - Greater than (>)
//    - Less than (<)
//    - Greater than or equal to (>=)
//    - Less than or equal to (<=)
//
// 5. Logical operators work with Boolean expressions:
//    - AND (&&): true when both operands are truthy.
//    - OR (||): true when at least one operand is truthy.
//    - NOT (!): reverses the truthiness of a value.
//
// 6. Boolean() converts a value to its Boolean equivalent.
//
// 7. Falsy values include:
//    false, 0, -0, 0n, "", null, undefined and NaN.
//    All other values are truthy, including empty arrays and objects.
//
// 8. typeof returns "boolean" for true and false.
//
// 9. In Playwright automation, Boolean values are commonly used
//    to represent login status, element visibility and test conditions.
