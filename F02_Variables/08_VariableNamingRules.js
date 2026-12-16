// Program: Demonstrate variable naming rules in JavaScript.
// Concept: JavaScript variable names must follow specific naming rules and conventions.

console.log("===== VARIABLE NAMING RULES =====\n");

// Example 1: Use camelCase naming convention.
let testName = "Login";
let browserName = "Chrome";
let testStatus = "Passed";

console.log("Test Name:", testName);
console.log("Browser Name:", browserName);
console.log("Test Status:", testStatus);

// Example 2: Variable names can contain numbers.
let testCase1 = "Login Test";
let testCase2 = "Logout Test";

console.log("\nTest Case 1:", testCase1);
console.log("Test Case 2:", testCase2);

// Example 3: Variable names can start with an underscore.
let _testCount = 5;

console.log("\nTest Count:", _testCount);

// Example 4: Variable names can start with a dollar sign.
let $testResult = "Successful";

console.log("Test Result:", $testResult);

// Example 5: JavaScript variable names are case-sensitive.
let userName = "John";
let UserName = "David";

console.log("\nUser Name:", userName);
console.log("Different Variable:", UserName);

// Example 6: Demonstrate invalid variable names.
// The following declarations would cause SyntaxErrors.

// let 1testName = "Login";       // Cannot start with a number.
// let test-name = "Login";       // Hyphens are not allowed.
// let let = "Login";             // Reserved keyword cannot be used.
// let user name = "John";        // Spaces are not allowed.

// Notes: JavaScript Variable Naming Rules
//
// 1. Variable names must follow JavaScript identifier rules.
//    - They identify variables in a program.
//    - Names should be meaningful and descriptive.
//
// 2. Variable names can contain:
//    - Letters (A-Z and a-z).
//    - Numbers (0-9), but not as the first character.
//    - Underscores (_).
//    - Dollar signs ($).
//
// 3. Variable names cannot:
//    - Start with a number.
//    - Contain spaces.
//    - Contain hyphens (-).
//    - Use reserved keywords as identifiers.
//
// 4. JavaScript variable names are case-sensitive.
//    - userName and UserName are different variables.
//    - testName and testname are different variables.
//
// 5. Common naming conventions:
//    - camelCase: testName, browserName.
//    - PascalCase: TestDetails.
//    - snake_case: test_name.
//    - UPPER_SNAKE_CASE: MAX_RETRIES.
//
// 6. camelCase is commonly used for JavaScript variables.
//    - Start with a lowercase letter.
//    - Capitalize the first letter of each subsequent word.
//
// 7. Reserved keywords cannot be used as variable names.
//    - Examples: let, const, var, if, function and return.
//
// 8. Best practices for naming variables:
//    - Use meaningful and descriptive names.
//    - Avoid unnecessary abbreviations.
//    - Maintain consistent naming conventions.
//    - Use uppercase names for constants when appropriate.
//
// 9. In Playwright automation, meaningful variable names improve
//    readability when working with:
//    - Page objects and locators.
//    - Test data and user details.
//    - Browser configuration.
//    - Expected results and test statuses.
