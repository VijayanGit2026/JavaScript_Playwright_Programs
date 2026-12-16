// Program: Demonstrate accessing array elements in JavaScript.
// Concept: Array elements can be accessed using their zero-based index positions.

console.log("===== Accessing Array Elements =====\n");

// Example 1: Access elements using index positions.
const testCases = ["Login", "Search", "Checkout"];

console.log("Complete Array:", testCases);
console.log("First Element:", testCases[0]);
console.log("Second Element:", testCases[1]);
console.log("Third Element:", testCases[2]);

// Example 2: Access the last element using array length.
console.log("Last Element:", testCases[testCases.length - 1]);

// Example 3: Access an element using a variable.
const index = 1;

console.log("Element at Index", index, ":", testCases[index]);

// Example 4: Access an element outside the array range.
console.log("Element at Invalid Index:", testCases[5]); //undefined

// Notes: Accessing Array Elements
//
// 1. Array elements are accessed using their index positions.
//    - Square bracket notation is used.
//    - Example: testCases[0]
//
// 2. JavaScript arrays use zero-based indexing.
//    - First element: index 0.
//    - Second element: index 1.
//    - Third element: index 2.
//l
// 3. The last element can be accessed using length - 1.
//    - Example: testCases[testCases.length - 1]
//
// 4. An array element can be accessed using a variable as an index.
//    - Example: testCases[index]
//
// 5. Accessing an index outside the array range returns undefined.
//    - It does not automatically throw an error.
//
// 6. Array indexes are numeric and begin at 0.
//    - The length property gives the total number of elements.
//    - The last valid index is length - 1.
//
// 7. Accessing array elements is useful in Playwright automation.
//    - Retrieving individual test data values.
//    - Selecting a browser from a browser list.
//    - Accessing specific test scenarios.
