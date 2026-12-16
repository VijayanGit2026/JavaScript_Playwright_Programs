// Program: Demonstrate looping through arrays in JavaScript.
// Concept: This example explains different ways to iterate through
// arrays using practical examples.

console.log("===== LOOPING THROUGH ARRAYS =====\n");

// Example 1: Display all array elements using for...of.
console.log("Example 1: Display test cases");

const testCases = ["Login", "Search", "Checkout"];

console.log("Original:", testCases);

for (const testCase of testCases) {
  console.log(testCase);
}

// Example 2: Display array elements using a traditional for loop.
console.log("\nExample 2: Display browsers with indexes");

const browsers = ["Chrome", "Firefox", "WebKit"];

for (let i = 0; i < browsers.length; i++) {
  console.log("Index:", i, "Browser:", browsers[i]);
}

// Example 3: Display only passed test cases.
console.log("\nExample 3: Display passed test cases");

const testResults = ["Passed", "Failed", "Passed", "Passed"];

for (let i = 0; i < testResults.length; i++) {
  if (testResults[i] === "Passed") {
    console.log("Test", i + 1, ":", testResults[i]);
  }
}

// Example 4: Calculate the total of array elements.
console.log("\nExample 4: Calculate total marks");

const marks = [80, 90, 75, 85];
let total = 0;

for (const mark of marks) {
  total += mark;
}

console.log("Total Marks:", total);
console.log("Average Marks:", total / marks.length);

// Example 5: Iterate through an array using forEach().
console.log("\nExample 5: Display test case names using forEach");

testCases.forEach((testCase, index) => {
  console.log("Test Case", index + 1, ":", testCase);
});

// Notes: Looping Through Arrays
//
// 1. Arrays store multiple values in a single variable.
//
// 2. Common ways to loop through arrays:
//    - Traditional for loop.
//    - for...of loop.
//    - forEach() method.
//    - while loop.
//    - for...in loop (generally not recommended for array values).
//
// 3. Array indexing:
//    - Array indexes start from 0.
//    - The first element is at index 0.
//    - The last element is at index array.length - 1.
//
// 4. Array length:
//    - The length property returns the number of array elements.
//    - Use i < array.length to iterate through all valid indexes.
//
// 5. Traditional for loop:
//    - Provides direct access to the array index.
//    - Useful when an index is required or iteration needs control.
//
// 6. for...of loop:
//    - Provides array element values directly.
//    - Does not automatically provide the array index.
//    - Use entries() when both index and value are required.
//
// 7. forEach() method:
//    - Executes a callback function for each array element.
//    - Provides the element, index, and original array as callback
//      arguments, in that order.
//    - Does not support break or continue directly.
//    - Use for...of when early termination is required.
//
// 8. while loop:
//    - Can iterate through arrays using an index.
//    - Requires careful initialization and index updates.
//
// 9. for...in loop:
//    - Iterates over enumerable property keys.
//    - It is generally better to use for, for...of, or forEach()
//      when processing array elements.
//
// 10. Empty arrays:
//     - A loop does not execute its body when there are no elements.
//
// 11. In Playwright automation, array iteration is useful for:
//     - Executing multiple test cases.
//     - Checking multiple browser names.
//     - Validating lists of URLs.
//     - Processing test data and expected results.
