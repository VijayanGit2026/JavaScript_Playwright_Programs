// Program: Demonstrate continue statement in JavaScript.
// Concept: This example explains how the continue statement skips
// the current loop iteration and proceeds to the next iteration.

console.log("===== CONTINUE STATEMENT =====\n");

// Example 1: Skip number 3.
console.log("Example 1: Skip number 3");

for (let i = 1; i <= 5; i++) {
  if (i === 3) {
    continue;
  }

  console.log(i);
}

// Example 2: Print only odd numbers.
console.log("\nExample 2: Print only odd numbers");

for (let number = 1; number <= 10; number++) {
  if (number % 2 === 0) {
    continue;
  }

  console.log(number);
}

// Example 3: Skip failed test cases.
console.log("\nExample 3: Skip failed test cases");

const testResults = ["Passed", "Failed", "Passed", "Failed", "Passed"];

for (let i = 0; i < testResults.length; i++) {
  if (testResults[i] === "Failed") {
    continue;
  }

  console.log("Executing test at index:", i, "-", testResults[i]);
}

// Example 4: Use continue in a while loop.
console.log("\nExample 4: Continue in a while loop");

let count = 0;

while (count < 5) {
  count++;

  if (count === 3) {
    continue;
  }

  console.log(count);
}

// Notes: Continue Statement
//
// 1. The continue statement skips the remaining statements in the
//    current loop iteration and proceeds to the next iteration.
//
// 2. The continue statement can be used in:
//    - for loops.
//    - while loops.
//    - do...while loops.
//    - for...of loops.
//    - for...in loops.
//
// 3. When continue executes:
//    - The remaining code in the current iteration is skipped.
//    - The loop proceeds according to its loop type.
//    - The next iteration begins if the loop condition allows it.
//
// 4. Behavior in different loops:
//    - for loop: The update expression executes before the next
//      condition check.
//    - while loop: The condition is checked again.
//    - do...while loop: The condition is checked after the
//      current iteration.
//
// 5. Important while loop rule:
//    - Update the loop variable before continue when necessary.
//    - Otherwise, the condition may remain true indefinitely,
//      causing an infinite loop.
//
// 6. The continue statement is commonly used with if conditions
//    to skip unwanted values or records.
//
// 7. Difference between break and continue:
//    - break terminates the entire loop.
//    - continue skips only the current iteration.
//
// 8. In nested loops:
//    - An ordinary continue affects only the nearest enclosing loop.
//    - The outer loop continues normally.
//
// 9. In Playwright automation, continue can be useful for skipping
//    unwanted test data or records that do not meet specific
//    execution conditions.
