// Program: Object Properties
// Concept: Understanding JavaScript object properties and storing data as key-value pairs

console.log('===== JavaScript Object Properties =====\n');

// Example 1: Object with Multiple Properties

const employee = {
  name: 'Vijay',
  age: 30,
  role: 'Automation Tester',
  salary: 50000
};

console.log('Example 1: Employee Object');
console.log(employee);


// Example 2: Property Keys and Values

console.log('\nExample 2: Property Keys and Values');

console.log('name:', employee.name);
console.log('age:', employee.age);
console.log('role:', employee.role);
console.log('salary:', employee.salary);


// Example 3: Properties with Different Data Types

const testDetails = {
  testName: 'Login Test',
  testId: 101,
  isPassed: true,
  browser: null,
  tools: ['JavaScript', 'Playwright'],
  address: {
    city: 'Chennai',
    country: 'India'
  }
};

console.log('\nExample 3: Different Property Data Types');
console.log(testDetails);


// Example 4: Property Values Using Expressions

const price = 1000;
const quantity = 3;

const product = {
  name: 'Keyboard',
  price: price,
  quantity: quantity,
  total: price * quantity
};

console.log('\nExample 4: Property Values Using Expressions');
console.log(product);


// Example 5: Property Names with Spaces

const userDetails = {
  name: 'Vijay',
  'user role': 'Tester',
  'company name': 'ABC Technologies'
};

console.log('\nExample 5: Property Names with Spaces');
console.log(userDetails);


// Example 6: Property Names as Strings

const browserDetails = {
  'browser': 'Chrome',
  'version': 143,
  'platform': 'Windows'
};

console.log('\nExample 6: String Property Names');
console.log(browserDetails);


// Notes: Object Properties
//
// 1. Object Properties
//    - An object property consists of a key and a value.
//    - Syntax: key: value
//    - Properties are separated by commas.
//    - Example: name: 'Vijay'
//
// 2. Property Keys
//    - Object property keys are strings or symbols.
//    - Numeric property names are converted to strings.
//    - Identifier-style keys can be written without quotes.
//    - Keys containing spaces or special characters need quotes.
//
// 3. Property Values
//    - Values can be strings, numbers, booleans, null,
//      undefined, arrays, functions, or other objects.
//    - Objects can contain nested objects and arrays.
//
// 4. Property Values Using Expressions
//    - Property values can be variables or expressions.
//    - Expressions are evaluated when the object is created.
//    - Example: total: price * quantity
//
// 5. Property Names with Spaces
//    - Such properties cannot be accessed using dot notation.
//    - Bracket notation is required to access them.
//    - Example: userDetails['user role']
//
// 6. Object Property Rules
//    - Property names must be unique for predictable object design.
//    - Duplicate keys in an object literal are allowed.
//    - If a key is repeated, the later value overrides the earlier one.
//    - Objects are mutable, so their properties can be changed.
//
// 7. Objects in Playwright
//    - Objects organize test data into meaningful properties.
//    - Browser settings can be stored as object properties.
//    - Login credentials and test configurations can be grouped.
//    - Structured properties improve readability and maintainability.