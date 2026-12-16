// Program: Demonstrate switch statement in JavaScript.
// Concept: This example explains switch statement using practical examples.

console.log("===== SWITCH STATEMENT =====\n");

// Example 1: Basic switch statement
console.log("Example 1: Basic Switch Statement");

let day = 3;

switch (day) {
  case 1:
    console.log("Monday");
    break;

  case 2:
    console.log("Tuesday");
    break;

  case 3:
    console.log("Wednesday");
    break;

  case 4:
    console.log("Thursday");
    break;

  default:
    console.log("Invalid day.");
}

// Example 2: Browser selection
console.log("\nExample 2: Browser Selection");

let browser = "Chrome";

switch (browser) {
  case "Chrome":
    console.log("Launch Chrome browser.");
    break;

  case "Firefox":
    console.log("Launch Firefox browser.");
    break;

  case "WebKit":
    console.log("Launch WebKit browser.");
    break;

  default:
    console.log("Unsupported browser.");
}

// Example 3: Multiple cases with shared execution
console.log("\nExample 3: Multiple Cases");

let role = "Admin";

switch (role) {
  case "Admin":
  case "Manager":
    console.log("Access granted to management features.");
    break;

  case "User":
    console.log("Access granted to user features.");
    break;

  default:
    console.log("Access denied.");
}

// Example 4: Switch with string values
console.log("\nExample 4: Application Status");

let testStatus = "Success";

switch (testStatus) {
  case "Success":
    console.log("Test passed.");
    break;

  case "Failed":
    console.log("Test failed.");
    break;

  case "Skipped":
    console.log("Test skipped.");
    break;

  default:
    console.log("Unknown test status.");
}

// Example 5: Default case
console.log("\nExample 5: Default Case");

let environment = "Development";

switch (environment) {
  case "Production":
    console.log("Production environment selected.");
    break;

  case "Testing":
    console.log("Testing environment selected.");
    break;

  default:
    console.log("Default environment selected.");
}

// Notes: Switch Statement
//
// 1. The switch statement is used for multiple-value selection.
//    - It compares one expression against different case values.
//
// 2. Syntax:
//    - switch (expression) {
//        case value1:
//          statements;
//          break;
//        default:
//          statements;
//      }
//
// 3. The switch expression is evaluated once.
//    - JavaScript compares its result with each case value.
//
// 4. Case comparisons use strict equality (===).
//    - Both value and data type must match.
//    - Example: case 1 does not match the string "1".
//
// 5. The break statement terminates the switch block.
//    - It prevents execution from continuing into the next case.
//    - Without break, execution can fall through to subsequent cases.
//
// 6. The default case executes when no case matches.
//    - It is optional.
//    - It can appear anywhere inside the switch block.
//    - It is commonly placed at the end.
//
// 7. Multiple case labels can share the same execution block.
//    - This is useful when different values require the same action.
//
// 8. Switch statements are useful for fixed-value comparisons.
//    - Use if...else when conditions involve ranges or complex logic.
//
// 9. Common automation use cases:
//    - Selecting a browser.
//    - Selecting an environment.
//    - Handling application status.
//    - Choosing actions based on user roles.
