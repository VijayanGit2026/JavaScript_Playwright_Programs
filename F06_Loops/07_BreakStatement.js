// Program: Demonstrate break statement in JavaScript.
// Concept: This example explains how the break statement terminates
// a loop before its normal completion.

console.log("===== BREAK STATEMENT =====\n");

// Example 1: Stop the loop when the number reaches 4.
console.log("Example 1: Stop the loop at 4");

for (let i = 1; i <= 10; i++) {
  if (i === 4) {
    break;
  }

  console.log(i);
}

// Example 2: Find a specific browser and stop searching.
console.log("\nExample 2: Find a specific browser");

const browsers = ["Chrome", "Firefox", "WebKit", "Edge"];

for (const browser of browsers) {
  console.log("Checking:", browser);

  if (browser === "WebKit") {
    console.log("Browser found:", browser);
    break;
  }
}

// Example 3: Stop searching when a failed test is found.
console.log("\nExample 3: Find the first failed test");

const testResults = ["Passed", "Passed", "Failed", "Passed"];

for (let i = 0; i < testResults.length; i++) {
  if (testResults[i] === "Failed") {
    console.log("Failed test found at index:", i);
    break;
  }

  console.log("Test", i + 1, ":", testResults[i]);
}

// Example 4: Break from a while loop.
console.log("\nExample 4: Break from a while loop");

let count = 1;

while (count <= 5) {
  if (count === 3) {
    break;
  }

  console.log(count);
  count++;
}

// Notes: Break Statement
//
// 1. The break statement is used to terminate a loop immediately.
//
// 2. When break executes:
//    - The current loop stops immediately.
//    - The remaining loop iterations are skipped.
//    - Execution continues with the first statement after the loop.
//
// 3. The break statement can be used in:
//    - for loops.
//    - while loops.
//    - do...while loops.
//    - for...of loops.
//    - for...in loops.
//    - switch statements.
//
// 4. The break statement is commonly used with if conditions.
//    - This allows a loop to stop when a specific condition is met.
//
// 5. Without break:
//    - A loop continues until its condition becomes false.
//    - All normal iterations are completed.
//
// 6. With break:
//    - A loop can terminate before all iterations are completed.
//    - It can help stop searching after finding a required value.
//
// 7. In nested loops:
//    - An ordinary break terminates only the nearest enclosing loop.
//    - It does not automatically terminate all outer loops.
//
// 8. Difference between break and continue:
//    - break terminates the loop completely.
//    - continue skips the current iteration and proceeds to the next.
//
// 9. In Playwright automation, break can be useful when searching
//    through test data or browser options and the required item
//    has already been found.
//
// 10. Use break carefully so that the loop exits only when the
//     intended stopping condition is satisfied.
