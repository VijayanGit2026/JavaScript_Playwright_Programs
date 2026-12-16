// Program: Demonstrate do while loop in JavaScript.
// Concept: This example explains how a do...while loop executes a block
// of code at least once before checking the condition.

console.log("===== DO WHILE LOOP =====\n");

// Example 1: Print numbers from 1 to 5.
console.log("Example 1: Print numbers from 1 to 5");

let i = 1;

do {
  console.log(i);
  i++;
} while (i <= 5);

// Example 2: Print even numbers from 2 to 10.
console.log("\nExample 2: Print even numbers from 2 to 10");

let number = 2;

do {
  console.log(number);
  number += 2;
} while (number <= 10);

// Example 3: Execute the loop once when the condition is false.
console.log("\nExample 3: Execute the loop at least once");

let count = 10;

do {
  console.log("Loop executed. Count:", count);
  count++;
} while (count <= 5);

// Example 4: Calculate the sum of numbers from 1 to 5.
console.log("\nExample 4: Calculate the sum of numbers from 1 to 5");

let value = 1;
let total = 0;

do {
  total += value;
  value++;
} while (value <= 5);

console.log("Total:", total);

// Notes: Do While Loop
//
// 1. A do...while loop executes a block of code first and checks
//    the condition after the execution.
//
// 2. Basic syntax:
//    do {
//      // Code to execute
//    } while (condition);
//
// 3. Loop execution:
//    - The loop body executes first.
//    - The condition is checked after the loop body.
//    - If the condition is true, the loop executes again.
//    - If the condition is false, the loop stops.
//
// 4. A do...while loop always executes at least once.
//    - This is true even when the condition is initially false.
//
// 5. The semicolon after the while condition is required.
//    Example: while (condition);
//
// 6. Initialization is generally performed before the loop.
//    - The update statement is usually placed inside the loop body.
//
// 7. Forgetting to update the loop variable may create an
//    infinite loop if the condition remains true.
//
// 8. Difference between while and do...while:
//    - while: Checks the condition before executing the loop body.
//    - do...while: Checks the condition after executing the loop body.
//
// 9. A do...while loop is useful when an operation must execute
//    at least once before deciding whether to repeat it.
//
// 10. In automation, do...while logic can be useful for performing
//     an initial action before checking whether another attempt
//     is required. Always define a suitable exit condition.
