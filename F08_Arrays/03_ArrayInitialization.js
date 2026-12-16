// Program: Demonstrate array initialization in JavaScript.
// Concept: An array can be initialized with multiple elements when it is created.

console.log("===== JavaScript Array Initialization =====\n");

// Example 1: Initialize an array with string values.
const testCases = ["Login", "Search", "Checkout"];

console.log("Test Cases:", testCases);

// Example 2: Initialize an array with numeric values.
const marks = [85, 90, 95];

console.log("Marks:", marks);

// Example 3: Initialize an array with different data types.
const testData = ["Admin", 25, true];

console.log("Test Data:", testData);

// Example 4: Initialize an array with an empty collection.
const browsers = [];

console.log("Empty Browsers Array:", browsers);

// Notes: Array Initialization
//
// 1. Array initialization means assigning initial values when creating an array.
//    - Example: const testCases = ["Login", "Search", "Checkout"];
//
// 2. Arrays are initialized using square brackets [].
//    - Elements are separated by commas.
//    - An empty array contains no elements.
//
// 3. JavaScript arrays can store different data types.
//    - Strings, numbers, booleans, objects, and other arrays.
//
// 4. Array elements are ordered and use zero-based indexing.
//    - First element: index 0.
//    - Second element: index 1.
//    - Third element: index 2.
//
// 5. An array can be initialized with const, let, or var.
//    - const prevents reassignment of the array variable.
//    - let and var allow reassignment.
//    - Array elements can still be modified when the array uses const.
//
// 6. The length property returns the number of elements.
//    - Example: testCases.length returns 3.
//
// 7. Arrays can be initialized with values and modified later.
//    - push() adds elements to the end.
//    - pop() removes the last element.
//
// 8. Arrays are commonly used in Playwright automation.
//    - Storing test data.
//    - Maintaining browser lists.
//    - Managing multiple test scenarios.
