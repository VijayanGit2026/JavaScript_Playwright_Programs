// Program: Demonstrate array length in JavaScript.
// Concept: The length property returns the total number of elements in an array.

console.log("===== Array Length =====\n");

// Example 1: Find the length of an array.
const testCases = ["Login", "Search", "Checkout"];

console.log("Test Cases:", testCases);
console.log("\nNumber of Test Cases:", testCases.length);//3

// Example 2: Find the length of an empty array.
const emptyArray = [];

console.log("\nEmpty Array:", emptyArray); //[]
console.log("Empty Array Length:", emptyArray.length); //0

// Example 3: Find the length after adding elements.
testCases.push("Payment");

console.log("\nAfter Adding an Element:", testCases);
console.log("Updated Array Length:", testCases.length);//4

// Example 4: Find the length after removing elements.
testCases.pop();

console.log("\nAfter Removing an Element:", testCases);
console.log("Updated Array Length:", testCases.length);

// Example 5: Access the last element using array length.
console.log("\nLast Test Case:", testCases[testCases.length - 1]);

// Notes: Array Length
//
// 1. The length property returns the total number of elements in an array.
//    - Syntax: array.length
//    - Example: testCases.length
//
// 2. Array length is a property, not a method.
//    - Use testCases.length.
//    - Do not use testCases.length().
//
// 3. Array indexes start from 0.
//    - First element: index 0.
//    - Second element: index 1.
//    - Last element: index length - 1.
//
// 4. An empty array has a length of 0.
//    - Example: const emptyArray = [];
//
// 5. Array length changes when elements are added or removed.
//    - push() and unshift() increase the length.
//    - pop() and shift() decrease the length.
//    - splice() can increase or decrease the length.
//
// 6. The length property can also be assigned a value.
//    - Reducing length removes elements from the end.
//    - Increasing length creates empty slots.
//    - Example: testCases.length = 2;
//
// 7. The length property is useful for array iteration.
//    - It is commonly used in for loops.
//    - Example: for (let i = 0; i < testCases.length; i++).
//
// 8. Array length is useful in Playwright automation.
//    - Counting test scenarios.
//    - Checking the number of available test data records.
//    - Validating the number of matching elements.
