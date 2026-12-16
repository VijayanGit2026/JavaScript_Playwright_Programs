// Program: Demonstrate nested if statement in JavaScript.
// Concept: This example explains nested if statement using practical examples.

console.log("===== NESTED IF STATEMENT =====\n");

// Example 1: Checking age and driving license
console.log("Example 1: Driving Eligibility");

let age = 25;
let hasLicense = true;

if (age >= 18) {
  console.log("Age requirement satisfied.");

  if (hasLicense) {
    console.log("You are eligible to drive.");
  } else {
    console.log("A driving license is required.");
  }
} else {
  console.log("You are not old enough to drive.");
}

// Example 2: Checking login credentials
console.log("\nExample 2: Login Validation");

let isUsernameValid = true;
let isPasswordValid = true;

if (isUsernameValid) {
  console.log("Username is valid.");

  if (isPasswordValid) {
    console.log("Login successful.");
  } else {
    console.log("Invalid password.");
  }
} else {
  console.log("Invalid username.");
}

// Example 3: Checking test execution
console.log("\nExample 3: Test Execution");

let isBrowserAvailable = true;
let isApplicationLoaded = true;

if (isBrowserAvailable) {
  console.log("Browser is available.");

  if (isApplicationLoaded) {
    console.log("Application loaded successfully.");
    console.log("Execute the test.");
  } else {
    console.log("Application failed to load.");
  }
} else {
  console.log("Browser is not available.");
}

// Example 4: Checking marks and grade
console.log("\nExample 4: Student Grade");

let marks = 85;

if (marks >= 50) {
  console.log("Student passed.");

  if (marks >= 75) {
    console.log("Grade: B or above.");
  } else {
    console.log("Grade: C.");
  }
} else {
  console.log("Student failed.");
}

// Notes: Nested If Statement
//
// 1. A nested if statement is an if statement placed inside another
//    if statement.
//
// 2. Syntax:
//    - if (condition1) {
//        if (condition2) {
//          statements;
//        }
//      }
//
// 3. The outer if condition is evaluated first.
//    - If the outer condition is false, its inner if block is skipped.
//    - If the outer condition is true, execution enters its block.
//
// 4. The inner if condition is evaluated only when execution reaches it.
//    - It can have its own else block.
//    - It can also contain additional nested conditions.
//
// 5. Nested if statements can have multiple levels.
//    - Avoid unnecessary nesting because deeply nested code is harder
//      to read and maintain.
//
// 6. Each if statement can have its own else block.
//    - An else block belongs to the nearest unmatched if statement.
//
// 7. Nested if statements are different from else if statements.
//    - Nested if checks a condition inside another condition's block.
//    - Else if checks alternative conditions in the same decision chain.
//
// 8. Common automation use cases:
//    - Checking browser availability before opening a page.
//    - Checking login status before performing an action.
//    - Validating application loading before executing tests.
//    - Checking multiple requirements before continuing a workflow.
