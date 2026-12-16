// Program: Demonstrate array introduction in JavaScript.
// Concept: This example explains how arrays store multiple values in a single variable.

console.log("===== JavaScript Array Introduction =====\n");

// Example 1: Create an array of test cases.
const testCases = ["Login", "Search", "Checkout"];

console.log("Test Cases:", testCases);

// Example 2: Create an array with different data types.
const testData = ["Admin", 25, true];

console.log("Test Data:", testData);

// Example 3: Display the number of elements.
console.log("Number of Test Cases:", testCases.length);

// Notes: Array Introduction
//
// 1. An array is a non-primitive data structure used to store multiple values in a single variable.
//
// 2. Array elements can contain different data types.
//    - Strings, numbers, booleans, objects, and other arrays.
//    - JavaScript arrays are not restricted to one data type.
//
// 3. Array elements are stored in an ordered sequence.
//    - The first element has index 0.
//    - The second element has index 1.
//    - The index increases by 1 for each element.
//
// 4. Arrays are created using square brackets [].
//    - Example: const browsers = ["Chrome", "Firefox", "WebKit"];
//
// 5. Arrays are objects in JavaScript.
//    - typeof [] returns "object".
//    - Array.isArray() can be used to check whether a value is an array.
//
// 6. Arrays are mutable.
//    - Their elements can be added, updated, or removed.
//    - A const array cannot be reassigned, but its elements can be modified.
//
// 7. The length property returns the number of elements in an array.
//
// 8. Arrays are commonly used in Playwright automation.
//    - Storing test case names.
//    - Storing browser names.
//    - Managing test data.
//    - Iterating through multiple test scenarios.
