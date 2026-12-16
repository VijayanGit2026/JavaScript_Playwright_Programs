// Program: Demonstrate for loop in JavaScript.
// Concept: This example explains how a for loop repeats a block of code.

console.log("===== FOR LOOP =====\n");

// Example 1: Print numbers from 1 to 5.
console.log("Example 1: Print numbers from 1 to 5");

for (let i = 1; i <= 5; i++) {
  console.log(i);
}

// Example 2: Print even numbers from 2 to 10.
console.log("\nExample 2: Print even numbers from 2 to 10");

for (let i = 2; i <= 10; i += 2) {
  console.log(i);
}

// Example 3: Calculate the sum of numbers from 1 to 5.
console.log("\nExample 3: Calculate the sum of numbers from 1 to 5");

let total = 0;

for (let i = 1; i <= 5; i++) {
  total += i;
}

console.log("Total:", total);

// Notes: For Loop
//
// 1. A for loop is used to execute a block of code repeatedly.
//
// 2. Basic syntax:
//    for (initialization; condition; update) {
//      // Code to execute
//    }
//
// 3. The three parts of a for loop:
//    - Initialization: Runs once before the loop starts.
//    - Condition: Checked before each iteration.
//    - Update: Runs after each iteration.
//
// 4. Loop execution:
//    - Initialization runs first.
//    - If the condition is true, the loop body executes.
//    - The update expression runs after the loop body.
//    - The condition is checked again.
//    - The loop stops when the condition becomes false.
//
// 5. The loop variable is commonly declared using let.
//    - A let variable declared in the for loop is block-scoped.
//    - It cannot be accessed outside the loop.
//
// 6. The update expression can use different operators:
//    - i++ increments by 1.
//    - i-- decrements by 1.
//    - i += 2 increments by 2.
//
// 7. A for loop is useful when the number of iterations is known
//    or when processing a sequence of values.
//
// 8. Be careful with the condition and update expressions.
//    - An incorrect condition may cause the loop to run too many times.
//    - A missing update may create an infinite loop.
