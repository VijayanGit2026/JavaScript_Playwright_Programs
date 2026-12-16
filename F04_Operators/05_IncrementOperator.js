// Program: Demonstrate increment operator in JavaScript.
// Concept: This example explains increment operator using a practical, beginner-friendly example.

console.log("===== INCREMENT OPERATOR =====\n");

// Example 1: Basic increment operator.

console.log("===== BASIC INCREMENT =====");

let count = 5;

count++;

console.log("After Increment:", count);

// Example 2: Pre-increment operator (++value).

console.log("\n===== PRE-INCREMENT =====");

let firstCount = 5;

console.log("Original Value:", firstCount);//5
console.log("Pre-Increment Result:", ++firstCount);//6
console.log("Updated Value:", firstCount);//6

// Example 3: Post-increment operator (value++).

console.log("\n===== POST-INCREMENT =====");

let secondCount = 5;

console.log("Original Value:", secondCount);//5
console.log("Post-Increment Result:", secondCount++);//5
console.log("Updated Value:", secondCount);//6

// Example 4: Increment operator in an expression.

console.log("\n===== INCREMENT IN EXPRESSIONS =====");

let score = 10;

let preIncrementResult = ++score;

console.log("Pre-Increment Result:", preIncrementResult);
console.log("Current Score:", score);

let postIncrementResult = score++;

console.log("Post-Increment Result:", postIncrementResult);
console.log("Updated Score:", score);

// Example 5: Increment operator in a loop.

console.log("\n===== INCREMENT IN LOOP =====");

for (let index = 1; index <= 3; index++) {
  console.log("Iteration:", index);
}

// Notes: Increment Operator
//
// 1. The increment operator (++) increases a numeric value by 1.
//
// 2. JavaScript provides two types of increment operators:
//    - Pre-increment (++value).
//    - Post-increment (value++).
//
// 3. Pre-increment (++value):
//    - Increases the variable value by 1 first.
//    - Then returns the updated value.
//    - Example: let count = 5; ++count returns 6.
//
// 4. Post-increment (value++):
//    - Returns the current value first.
//    - Then increases the variable value by 1.
//    - Example: let count = 5; count++ returns 5,
//      but the variable becomes 6.
//
// 5. When used as a standalone statement, both forms
//    increase the variable value by 1.
//
// 6. Increment requires a valid assignment target.
//    - Use let or another mutable variable.
//    - A const variable cannot be incremented.
//
// 7. Increment can be used in for loops to update
//    the loop counter after each iteration.
//
// 8. The increment operator can be applied to numeric strings
//    through JavaScript type conversion.
//    - Example: let value = "5"; value++ changes it to 6.
//
// 9. Increment operators are commonly used with counters,
//    indexes, and iteration logic.
//
// 10. Playwright tests can use increment operators to track
//     test execution counts and iteration numbers.
