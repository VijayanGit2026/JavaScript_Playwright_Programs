// Program: Demonstrate string concatenation operator in JavaScript.
// Concept: This example explains string concatenation using practical examples.

console.log("===== STRING CONCATENATION OPERATOR =====\n");

// Example 1: Basic string concatenation
console.log("Example 1: Basic String Concatenation");

const value = "Playwright";
const topic = "Automation";

const result = value + " " + topic;

console.log("First String:", value);
console.log("Second String:", topic);
console.log("Combined String:", result);

// Example 2: Concatenating multiple strings
console.log("\nExample 2: Multiple String Concatenation");

const firstName = "John";
const lastName = "Smith";

const fullName = firstName + " " + lastName;

console.log("Full Name:", fullName);

// Example 3: String concatenation with numbers
console.log("\nExample 3: String Concatenation with Numbers");

const course = "JavaScript";
const duration = 30;

console.log("Course Duration:", course + " - " + duration + " days");

// Example 4: Using the += assignment operator
console.log("\nExample 4: Concatenation Assignment");

let message = "Welcome";

message += " to JavaScript";

console.log("Message:", message);

// Example 5: Concatenating strings with variables
console.log("\nExample 5: Practical Example");

const browser = "Chrome";
const action = "Launch";

const testMessage = action + " the " + browser + " browser";

console.log("Test Message:", testMessage);

// Notes: String Concatenation Operator
//
// 1. The plus (+) operator is used to concatenate, or join, strings.
//    - Syntax: string1 + string2.
//    - Example: "Hello" + " World" returns "Hello World".
//
// 2. Multiple strings can be joined using the + operator.
//    - Example: "Java" + "Script" returns "JavaScript".
//
// 3. Spaces must be added explicitly when needed.
//    - Example: "Hello" + " " + "World" returns "Hello World".
//
// 4. JavaScript converts values to strings when one operand is a string.
//    - Example: "Age: " + 25 returns "Age: 25".
//    - This is different from numeric addition.
//
// 5. The += operator can append text to an existing variable.
//    - Example: message += " World".
//    - This is equivalent to message = message + " World".
//
// 6. The + operator has two common behaviors.
//    - With numbers, it performs addition.
//    - With strings, it performs concatenation.
//
// 7. Operator behavior depends on operand types.
//    - Example: 10 + 20 returns 30.
//    - Example: "10" + 20 returns "1020".
//
// 8. Template literals provide another way to combine strings.
//    - They use backticks (`) and ${expression}.
//    - Example: `Hello ${firstName}`.
//
// 9. String concatenation is useful in automation.
//    - Building test messages.
//    - Combining names, URLs, and test data.
//    - Creating readable log messages.
