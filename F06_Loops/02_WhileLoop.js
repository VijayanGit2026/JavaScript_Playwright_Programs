// Program: Demonstrate while loop in JavaScript.
// Concept: This example explains how a while loop repeats a block of code
// as long as the specified condition remains true.

console.log("===== WHILE LOOP =====\n");

// Example 1: Print numbers from 1 to 5.
console.log("Example 1: Print numbers from 1 to 5");

let i = 1;

while (i <= 5) {
  console.log(i);
  i++;
}

// Example 2: Print even numbers from 2 to 10.
console.log("\nExample 2: Print even numbers from 2 to 10");

let number = 2;

while (number <= 10) {
  console.log(number);
  number += 2;
}

// Example 3: Calculate the sum of numbers from 1 to 5.
console.log("\nExample 3: Calculate the sum of numbers from 1 to 5");

let count = 1;
let total = 0;

while (count <= 5) {
  total += count;
  count++;
}

console.log("Total:", total);

// Notes: While Loop
//
// 1. A while loop repeatedly executes a block of code as long as
//    its condition evaluates to true.
//
// 2. Basic syntax:
//    while (condition) {
//      // Code to execute
//      // Update the condition variable
//    }
//
// 3. Loop execution:
//    - The condition is checked before the loop body executes.
//    - If the condition is true, the loop body executes.
//    - The condition is checked again after each iteration.
//    - The loop stops when the condition becomes false.
//
// 4. A while loop can execute zero or more times.
//    - If the condition is false initially, the loop body is skipped.
//
// 5. Initialization is usually performed before the while loop.
//    - The loop variable is updated inside the loop body.
//
// 6. The update statement is important.
//    - It helps the condition eventually become false.
//    - Forgetting the update may create an infinite loop.
//
// 7. A while loop is useful when the number of iterations is not
//    known in advance and depends on a condition.
//
// 8. Difference between for and while loops:
//    - for loop: Initialization, condition, and update are written
//      together in the loop declaration.
//    - while loop: Initialization and update are generally written
//      separately from the loop condition.
//
// 9. In Playwright automation, while loops can be useful when
//    repeating an operation until a specific condition is met.
//    Use appropriate timeouts and exit conditions to avoid
//    infinite loops.
