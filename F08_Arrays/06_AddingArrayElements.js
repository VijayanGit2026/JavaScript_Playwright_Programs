// Program: Demonstrate adding array elements in JavaScript.
// Concept: New elements can be added to an array at the beginning, end, or a specific position.

console.log("===== Adding Array Elements =====\n");

// Example 1: Add an element at the end using push().
const testCases = ["Login", "Search"];

console.log("Original Array:", testCases);

testCases.push("Checkout");

console.log("\nAfter Adding at the End:", testCases);

// Example 2: Add an element at the beginning using unshift().
testCases.unshift("Registration");

console.log("\nAfter Adding at the Beginning:", testCases);

// Example 3: Add an element at a specific position using splice().
testCases.splice(2, 0, "Product Search");

console.log("\nAfter Adding at Index 2:", testCases);

// Example 4: Add multiple elements using push().
testCases.push("Payment", "Logout");

console.log("\nAfter Adding Multiple Elements:", testCases);

// Notes: Adding Array Elements
//
// 1. The push() method adds one or more elements to the end of an array.
//    - Example: testCases.push("Checkout");
//    - It returns the new array length.
//
// 2. The unshift() method adds one or more elements to the beginning.
//    - Example: testCases.unshift("Registration");
//    - Existing elements shift to higher index positions.
//    - It returns the new array length.
//
// 3. The splice() method can add elements at a specific index.
//    - Syntax: array.splice(start, deleteCount, item1, item2, ...);
//    - Use deleteCount as 0 to add elements without removing existing ones.
//    - Example: testCases.splice(2, 0, "Product Search");
//
// 4. Array indexes start from 0.
//    - First element: index 0.
//    - Second element: index 1.
//    - Third element: index 2.
//
// 5. These methods modify the original array.
//    - They are examples of array mutation.
//
// 6. An array declared with const can still have elements added.
//    - const prevents reassignment of the array variable.
//    - It does not prevent modification of array elements.
//
// 7. Adding array elements is useful in Playwright automation.
//    - Adding new test scenarios.
//    - Building browser lists.
//    - Collecting test data dynamically.
