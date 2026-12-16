// Program: Demonstrate removing array elements in JavaScript.
// Concept: Elements can be removed from an array at the beginning, end, or a specific position.

console.log("===== Removing Array Elements =====\n");

// Example 1: Remove the last element using pop().
const testCases = ["Login", "Search", "Checkout", "Payment"];

console.log("Original Array:", testCases);

testCases.pop();

console.log("\nAfter Removing the Last Element:", testCases);

// Example 2: Remove the first element using shift().
testCases.shift();

console.log("\nAfter Removing the First Element:", testCases);

// Example 3: Remove an element at a specific position using splice().
const removedElement = testCases.splice(1, 1);

console.log("\nRemoved Element:", removedElement);
console.log("After Removing Element at Index 1:", testCases);

// Check pop() and shift() with an empty array.
const emptyArray = [];

const popResult = emptyArray.pop();

console.log("\nPop Result from Empty Array:", popResult);

const shiftResult = emptyArray.shift();

console.log("Shift Result from Empty Array:", shiftResult);

// Example 4: Remove all remaining elements using splice().
const removedElements = testCases.splice(0, testCases.length);

console.log("\nRemoved All Elements:", removedElements);
console.log("After Removing All Elements:", testCases);

// Example 5: Try to remove an element from an empty array.
const emptyArrayRemoved = testCases.splice(1, 1);

console.log("\nRemoved Element from Empty Array:", emptyArrayRemoved);
console.log("After Trying to Remove Element:", testCases);

// Example 6: Remove multiple elements using splice().
const browsers = ["Chrome", "Firefox", "WebKit", "Edge"];

console.log("\nOriginal Browsers Array:", browsers);

const removedBrowsers = browsers.splice(1, 2);

console.log("Removed Browsers:", removedBrowsers);
console.log("After Removing Multiple Elements:", browsers);

// Notes: Removing Array Elements
//
// 1. The pop() method removes the last element from an array.
//    - Example: testCases.pop();
//    - It returns the removed element.
//    - It returns undefined if the array is empty.
//
// 2. The shift() method removes the first element from an array.
//    - Example: testCases.shift();
//    - Remaining elements shift to lower index positions.
//    - It returns the removed element.
//    - It returns undefined if the array is empty.
//
// 3. The splice() method removes elements from a specific position.
//    - Syntax: array.splice(start, deleteCount);
//    - start specifies the index position.
//    - deleteCount specifies the number of elements to remove.
//    - Example: testCases.splice(1, 1);
//
// 4. The splice() method returns an array containing the removed elements.
//    - If one element is removed, it returns an array with one element.
//    - If multiple elements are removed, it returns an array with those elements.
//    - If no elements are removed, it returns an empty array [].
//
// 5. Removing all elements using splice().
//    - Example: testCases.splice(0, testCases.length);
//    - This removes all elements from the original array.
//    - It returns an array containing all the removed elements.
//
// 6. These methods modify the original array.
//    - They are examples of array mutation.
//
// 7. Array indexes start from 0.
//    - First element: index 0.
//    - Second element: index 1.
//    - Third element: index 2.
//
// 8. An array declared with const can still have elements removed.
//    - const prevents reassignment of the array variable.
//    - It does not prevent modification of array elements.
//
// 9. Removing array elements is useful in Playwright automation.
//    - Removing completed test scenarios.
//    - Excluding unsupported browsers.
//    - Cleaning up test data.
