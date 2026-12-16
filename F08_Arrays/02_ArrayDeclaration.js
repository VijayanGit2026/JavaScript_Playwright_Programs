// Program: Demonstrate array declaration in JavaScript.
// Concept: An array can be declared as an empty collection before elements are added.

console.log("===== JavaScript Array Declaration =====\n");

// Example 1: Declare an empty array.
const testCases = [];

console.log("Initial Array:", testCases);

// Example 2: Add elements to the array.
testCases.push("Login");
testCases.push("Search");

console.log("After Adding Elements:", testCases);

// Example 3: Declare an array using the Array constructor.
const browsers = new Array();

browsers.push("Chrome");
browsers.push("Firefox");

console.log("Browsers:", browsers);

// Notes: Array Declaration
//
// 1. An array can be declared using square brackets [].
//    - Example: const testCases = [];
//    - This creates an empty array.
//
// 2. An array can also be declared using the Array constructor.
//    - Example: const browsers = new Array();
//    - Square bracket syntax is generally preferred.
//
// 3. Declaration and initialization are related but different concepts.
//    - Declaration creates a variable.
//    - Initialization assigns an initial value to that variable.
//    - Example: const testCases = []; declares and initializes an empty array.
//
// 4. Elements can be added to an array after declaration.
//    - push() adds elements to the end.
//    - unshift() adds elements to the beginning.
//
// 5. Array indexes start from 0.
//    - The first element has index 0.
//    - The second element has index 1.
//
// 6. An array declared with const cannot be reassigned.
//    - Its elements can still be added, updated, or removed.
//
// 7. Arrays are commonly used in Playwright automation.
//    - Storing test case names.
//    - Storing browser names.
//    - Managing test data for multiple scenarios.
