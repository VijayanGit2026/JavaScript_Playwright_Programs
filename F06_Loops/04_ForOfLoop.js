// Program: Demonstrate for...of loop in JavaScript.
// Concept: This example explains how a for...of loop iterates over
// values in iterable objects such as arrays and strings.

console.log("===== FOR OF LOOP =====\n");

// Example 1: Iterate through an array of browsers.
console.log("Example 1: Iterate through an array");

const browsers = ["Chrome", "Firefox", "WebKit"];

for (const browser of browsers) {
  console.log(browser);
}

// Example 2: Iterate through an array of test cases.
console.log("\nExample 2: Iterate through test cases");

const testCases = ["Login Test", "Search Test", "Logout Test"];

for (const testCase of testCases) {
  console.log("Executing:", testCase);
}

// Example 3: Calculate the total of array elements.
console.log("\nExample 3: Calculate the total");

const numbers = [10, 20, 30, 40, 50];
let total = 0; //0/10/30/60/100

for (const number of numbers) {
  total += number;
//  console.log("Total:", total);
}

console.log("\nFinalTotal:", total);

// Example 4: Iterate through characters in a string.
console.log("\nExample 4: Iterate through a string");

const topic = "JavaScript";

for (const character of topic) {
  console.log(character);
}

// Notes: For...Of Loop
//
// 1. A for...of loop is used to iterate over values of an iterable
//    object.
//
// 2. Basic syntax:
//    for (const value of iterable) {
//      // Code to execute
//    }
//
// 3. Common iterable objects include:
//    - Arrays
//    - Strings
//    - Maps
//    - Sets
//    - Other objects that implement the iterable protocol.
//
// 4. Loop execution:
//    - The loop retrieves the next value from the iterable.
//    - The loop body executes using that value.
//    - Iteration continues until there are no more values.
//
// 5. The loop variable can be declared using const or let.
//    - const is suitable when the variable is not reassigned.
//    - let can be used when reassignment is required.
//    - The loop variable is block-scoped.
//
// 6. With arrays, for...of provides element values directly.
//    - It does not automatically provide array indexes.
//    - Use entries() when both index and value are needed.
//
// 7. Difference between for...of and for...in:
//    - for...of iterates over iterable values.
//    - for...in iterates over enumerable property keys.
//
// 8. A normal plain object is not directly iterable with for...of.
//    - Use Object.keys(), Object.values(), or Object.entries()
//      to iterate over its properties.
//
// 9. In Playwright automation, for...of is useful for iterating
//    through browser names, test data, URLs, and test cases.
