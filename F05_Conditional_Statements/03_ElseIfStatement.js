// Program: Demonstrate else if statement in JavaScript.
// Concept: This example explains else if statement using practical examples.

console.log("===== ELSE IF STATEMENT =====\n");

// Example 1: Checking marks and grades
console.log("Example 1: Student Grade");

let marks = 85;

if (marks >= 90) {
  console.log("Grade: A");
} else if (marks >= 75) {
  console.log("Grade: B");
} else if (marks >= 50) {
  console.log("Grade: C");
} else {
  console.log("Grade: Fail");
}

// Example 2: Checking age categories
console.log("\nExample 2: Age Category");

let age = 25;

if (age < 13) {
  console.log("Category: Child");
} else if (age < 20) {
  console.log("Category: Teenager");
} else if (age < 60) {
  console.log("Category: Adult");
} else {
  console.log("Category: Senior Citizen");
}

// Example 3: Checking positive, negative, or zero
console.log("\nExample 3: Number Classification");

let number = -10;

if (number > 0) {
  console.log("The number is positive.");
} else if (number < 0) {
  console.log("The number is negative.");
} else {
  console.log("The number is zero.");
}

// Example 4: Checking browser type
console.log("\nExample 4: Browser Selection");

let browser = "Firefox";

if (browser === "Chrome") {
  console.log("Launch Chrome browser.");
} else if (browser === "Firefox") {
  console.log("Launch Firefox browser.");
} else if (browser === "WebKit") {
  console.log("Launch WebKit browser.");
} else {
  console.log("Unsupported browser.");
}

// Example 5: Checking test score
console.log("\nExample 5: Test Performance");

let score = 65;

if (score >= 90) {
  console.log("Performance: Excellent");
} else if (score >= 75) {
  console.log("Performance: Good");
} else if (score >= 50) {
  console.log("Performance: Average");
} else {
  console.log("Performance: Needs Improvement");
}

// Notes: Else If Statement
//
// 1. The else if statement is used to check multiple conditions.
//
// 2. Syntax:
//    - if (condition1) { statements; }
//    - else if (condition2) { statements; }
//    - else { statements; }
//
// 3. Conditions are evaluated from top to bottom.
//    - The first true condition's block is executed.
//    - Remaining conditions are skipped after a match.
//
// 4. The else block is optional.
//    - It executes when all preceding conditions are false.
//
// 5. Multiple else if blocks can be used.
//    - Each else if checks an additional condition.
//
// 6. The order of conditions is important.
//    - Check more specific or higher-threshold conditions first.
//    - A broader condition placed too early may prevent later
//      conditions from being reached.
//
// 7. Conditions can use comparison and logical operators.
//    - Examples: >, <, >=, <=, ===, !==, &&, ||.
//
// 8. Only one branch in an if...else if...else chain executes.
//
// 9. Common automation use cases:
//    - Selecting a browser based on configuration.
//    - Categorizing test results.
//    - Checking application status.
//    - Choosing test actions based on multiple conditions.
