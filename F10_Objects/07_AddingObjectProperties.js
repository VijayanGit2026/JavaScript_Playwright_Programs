// Program: Adding Object Properties
// Concept: Adding new properties to existing JavaScript objects

console.log('===== Adding Object Properties =====\n');

// Example 1: Adding Properties Using Dot Notation

const employee = {
  name: 'Vijay',
  role: 'Tester'
};

console.log('Example 1: Before Adding Properties');
console.log(employee);

employee.age = 30;
employee.city = 'Chennai';

console.log('\nExample 1: After Adding Properties');
console.log(employee);


// Example 2: Adding Properties Using Bracket Notation

console.log('\nExample 2: Bracket Notation');

employee['salary'] = 50000;
employee['department'] = 'Automation';

console.log(employee);


// Example 3: Adding Properties Using Variables

console.log('\nExample 3: Dynamic Property Addition');

const propertyName = 'experience';
const propertyValue = 5;

employee[propertyName] = propertyValue; // Adding a property using a variable as the key

console.log(employee);


// Example 4: Adding Properties with Different Data Types

const testDetails = {
  testName: 'Login Test'
};

console.log('\nExample 4: Before Adding Properties');
console.log(testDetails);

testDetails.testId = 101;
testDetails.isPassed = true;
testDetails.tools = ['JavaScript', 'Playwright'];
testDetails.environment = {
  browser: 'Chrome',
  platform: 'Windows'
};

console.log('\nExample 4: After Adding Properties');
console.log(testDetails);


// Example 5: Adding a Method to an Existing Object

const browser = {
  name: 'Chrome',
  version: 143
};

console.log('\nExample 5: Before Adding Method');
console.log(browser);

browser.displayBrowser = function () {
  console.log('Browser Name:', this.name);
  console.log('Browser Version:', this.version);
};

console.log('\nExample 5: After Adding Method');
browser.displayBrowser();


// Example 6: Adding Properties to a const Object

const tester = {
  name: 'Vijay'
};

console.log('\nExample 6: Before Adding Properties');
console.log(tester);

tester.role = 'Automation Tester';
tester.tool = 'Playwright';

console.log('\nExample 6: After Adding Properties');
console.log(tester);


// Notes: Adding Object Properties
//
// 1. Adding New Properties
//    - New properties can be added after object creation.
//    - Syntax: objectName.propertyName = value
//    - If the property does not exist, JavaScript creates it.
//
// 2. Dot Notation
//    - Used to add properties with valid identifier names.
//    - Example: employee.age = 30
//
// 3. Bracket Notation
//    - Used to add properties using strings or expressions.
//    - Example: employee['salary'] = 50000
//    - Supports property names containing spaces or special characters.
//
// 4. Dynamic Property Addition
//    - Property names can be stored in variables.
//    - Syntax: objectName[propertyName] = value
//    - The expression is evaluated to determine the property key.
//
// 5. Different Property Values
//    - Properties can contain strings, numbers, booleans,
//      arrays, nested objects, and functions.
//    - Objects can be expanded dynamically as needed.
//
// 6. Adding Methods
//    - Functions can be added as object properties.
//    - A function stored in an object can be called as a method.
//    - Regular functions can use this to access the object
//      when invoked as an object method.
//
// 7. const and Object Properties
//    - const prevents reassignment of the object variable.
//    - New properties can still be added to the object.
//    - const does not make the object immutable.
//
// 8. Playwright Applications
//    - Additional test data can be added dynamically.
//    - Environment-specific configuration can be extended.
//    - Runtime results can be stored as object properties.
//    - Avoid unintended changes to shared configuration objects.