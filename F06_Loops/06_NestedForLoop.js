// Program: Demonstrate nested for loop in JavaScript.
// Concept: This example explains how a nested for loop works
// by placing one for loop inside another for loop.

console.log("===== NESTED FOR LOOP =====\n");

// Example 1: Print rows and columns.
console.log("Example 1: Print rows and columns");

for (let row = 1; row <= 3; row++) {
  for (let column = 1; column <= 3; column++) {
    console.log("Row:", row, "Column:", column);
  }
}

// Example 2: Print a number pattern.
console.log("\nExample 2: Print a number pattern");

for (let i = 1; i <= 4; i++) {
  let pattern = "";

  for (let j = 1; j <= i; j++) {
    pattern += j + " ";
  }

  console.log(pattern);
}

// Example 3: Display multiplication tables.
console.log("\nExample 3: Multiplication tables");

for (let table = 2; table <= 3; table++) {
  console.log("\nMultiplication table of", table);

  for (let multiplier = 1; multiplier <= 5; multiplier++) {
    console.log(table + " x " + multiplier + " = " + table * multiplier);
  }
}

// Example 4: Iterate through a two-dimensional array.
console.log("\nExample 4: Iterate through a two-dimensional array");

const testResults = [
  ["Login", "Passed"],
  ["Search", "Passed"],
  ["Checkout", "Failed"],
];

for (let i = 0; i < testResults.length; i++) {
  for (let j = 0; j < testResults[i].length; j++) {
    console.log(testResults[i][j]);
  }
}

// Notes: Nested For Loop
//
// 1. A nested for loop means placing one for loop inside another
//    for loop.
//
// 2. Basic syntax:
//    for (initialization; condition; update) {
//      for (initialization; condition; update) {
//        // Inner loop code
//      }
//    }
//
// 3. Loop execution:
//    - The outer loop starts first.
//    - The inner loop completes all its iterations.
//    - The outer loop moves to its next iteration.
//    - The inner loop runs again for that outer iteration.
//    - This continues until the outer loop condition becomes false.
//
// 4. The outer loop controls how many times the inner loop runs.
//    - The inner loop completes its iterations for each outer
//      loop iteration.
//
// 5. Total iterations:
//    - If the outer loop runs 3 times and the inner loop runs
//      3 times for each outer iteration, the inner loop body
//      executes 3 x 3 = 9 times.
//
// 6. Each loop should generally use a different loop variable.
//    - Example: i for the outer loop and j for the inner loop.
//
// 7. Nested loops are useful for:
//    - Printing patterns.
//    - Generating multiplication tables.
//    - Processing rows and columns.
//    - Iterating through two-dimensional arrays.
//
// 8. Nested loops can increase execution time.
//    - Two loops that each run n times perform approximately
//      n x n operations.
//    - Avoid unnecessary nested loops when processing large data.
//
// 9. In Playwright automation, nested loops can be useful for
//    processing multiple test data sets across multiple browsers.
