// Program: Object Declaration
// Concept: Declaring and initializing JavaScript objects using different methods

console.log('===== JavaScript Object Declaration =====\n');

// Example 1: Object Declaration Using Object Literal

const user = {
  name: 'Vijay',
  age: 30,
  city: 'Chennai'
};

console.log('Example 1: Object Literal');
console.log(user);
console.log(typeof user);


// Example 2: Declaring an Empty Object

const employee = {};

console.log('\nExample 2: Empty Object');
console.log(employee);
console.log(typeof employee);


// Example 3: Object Declaration Using let

let browser = {
  name: 'Chrome',
  version: 143
};

console.log('\nExample 3: Object Using let');
console.log(browser);


// Example 4: Object Declaration Using Object Constructor

const tester = new Object();

tester.name = 'Vijay';
tester.role = 'Automation Tester';
tester.tool = 'Playwright';

console.log('\nExample 4: Object Constructor');
console.log(tester);


// Example 5: Object Declaration with Different Data Types

const testData = {
  testName: 'Login Test',
  testId: 101,
  isPassed: true,
  browser: null,
  tools: ['JavaScript', 'Playwright'],
  details: {
    module: 'Login',
    environment: 'QA'
  }
};

console.log('\nExample 5: Object with Different Data Types');
console.log(testData);


// Example 6: Object Declaration Using const and let

const constObject = {
  language: 'JavaScript'
};

let letObject = {
  language: 'Playwright'
};

console.log('\nExample 6: const and let Objects');
console.log(constObject);
console.log(letObject);


// Notes: Object Declaration
//
// 1. Object Literal
//    - The most common way to create an object in JavaScript.
//    - Syntax: const objectName = { key: value };
//    - Curly braces {} define an object literal.
//
// 2. Empty Object
//    - An empty object contains no properties initially.
//    - Syntax: const objectName = {};
//
// 3. Object Constructor
//    - Syntax: const objectName = new Object();
//    - Properties can be assigned after object creation.
//    - Object literal syntax is generally preferred.
//
// 4. const and let with Objects
//    - Both const and let can hold object references.
//    - const prevents reassignment of the variable reference.
//    - const does not make the object's properties immutable.
//    - let allows the variable reference to be reassigned.
//
// 5. Object Data Types
//    - Objects can contain strings, numbers, booleans, null,
//      arrays, functions, and other objects.
//    - Nested objects represent structured data.
//
// 6. typeof Operator
//    - typeof objectName returns 'object' for ordinary objects.
//    - Arrays also return 'object' with typeof.
//
// 7. JavaScript Objects in Playwright
//    - Browser configuration can be stored in objects.
//    - Test data can be organized using object properties.
//    - Locator details and environment settings can be grouped.
//    - Objects help make automation scripts readable and reusable.