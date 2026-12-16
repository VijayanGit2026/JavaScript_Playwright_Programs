
// Program: Demonstrate decrement operator in JavaScript.
// Concept: This example explains decrement operator using a practical, beginner-friendly example.

console.log("===== DECREMENT OPERATOR =====\n");

// Example 1: Basic decrement operator.

console.log("===== BASIC DECREMENT =====");

let count = 5;

count--;

console.log("After Decrement:", count);

// Example 2: Pre-decrement operator (--value).

console.log("\n===== PRE-DECREMENT =====");

let firstCount = 5;

console.log("Original Value:", firstCount);//5
console.log("Pre-Decrement Result:", --firstCount);//4
console.log("Updated Value:", firstCount);//4

// Example 3: Post-decrement operator (value--).

console.log("\n===== POST-DECREMENT =====");

let secondCount = 5;

console.log("Original Value:", secondCount);//5
console.log("Post-Decrement Result:", secondCount--);//5
console.log("Updated Value:", secondCount);//4

// Example 4: Decrement operator in an expression.

console.log("\n===== DECREMENT IN EXPRESSIONS =====");

let score = 10;

let preDecrementResult = --score;

console.log("Pre-Decrement Result:", preDecrementResult);
console.log("Current Score:", score);

let postDecrementResult = score--;

console.log("Post-Decrement Result:", postDecrementResult);
console.log("Updated Score:", score);

// Example 5: Decrement operator in a loop.

console.log("\n===== DECREMENT IN LOOP =====");

for (let index = 3; index >= 1; index--) {
  console.log("Countdown:", index);
}

// Notes: Decrement Operator
//
// 1. The decrement operator (--) decreases a numeric value by 1.
//
// 2. JavaScript provides two types of decrement operators:
//    - Pre-decrement (--value).
//    - Post-decrement (value--).
//
// 3. Pre-decrement (--value):
//    - Decreases the variable value by 1 first.
//    - Then returns the updated value.
//    - Example: let count = 5; --count returns 4.
//
// 4. Post-decrement (value--):
//    - Returns the current value first.
//    - Then decreases the variable value by 1.
//    - Example: let count = 5; count-- returns 5,
//      but the variable becomes 4.
//
// 5. When used as a standalone statement, both forms
//    decrease the variable value by 1.
//
// 6. Decrement requires a valid assignment target.
//    - Use let or another mutable variable.
//    - A const variable cannot be decremented.
//
// 7. Decrement can be used in loops to reduce the loop counter
//    after each iteration.
//
// 8. The decrement operator can be applied to numeric strings
//    through JavaScript type conversion.
//    - Example: let value = "5"; value-- changes it to 4.
//
// 9. Decrement operators are commonly used with countdowns,
//    counters, indexes, and reverse iteration.
//
// 10. Playwright tests can use decrement operators when
//     tracking remaining attempts or reverse iteration.
