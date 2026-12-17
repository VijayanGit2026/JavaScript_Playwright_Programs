// Program: Accessing Object Properties
// Concept: Accessing JavaScript object properties using dot notation and bracket notation

console.log('===== Accessing Object Properties =====\n');

// Example 1: Accessing Properties Using Dot Notation

const employee = {
  name: 'Vijay',
  age: 30,
  role: 'Automation Tester',
  city: 'Chennai'
};

console.log('Example 1: Dot Notation'); // Accessing properties using a fixed property name.
console.log(employee.name);
console.log(employee.age);
console.log(employee.role);
console.log(employee.city);


// Example 2: Accessing Properties Using Bracket Notation

console.log('\nExample 2: Bracket Notation'); // Accessing properties using strings or expressions.
console.log(employee['name']);
console.log(employee['age']);
console.log(employee['role']);
console.log(employee['city']);


// Example 3: Accessing Properties Using Variables

console.log('\nExample 3: Property Access Using Variables');

const propertyName = 'name';

console.log(employee[propertyName]);


// Example 4: Dot Notation vs Bracket Notation

console.log('\nExample 4: Dot vs Bracket Notation');

console.log(employee.name);
console.log(employee['name']);


// Example 5: Accessing Properties with Spaces

const userDetails = {
  name: 'Vijay',
  'user role': 'Tester',
  'company name': 'ABC Technologies'
};

console.log('\nExample 5: Properties with Spaces');

console.log(userDetails['user role']);
console.log(userDetails['company name']);


// Example 6: Accessing Nested Object Properties

const tester = {
  name: 'Vijay',
  skills: {
    language: 'JavaScript',
    tool: 'Playwright'
  }
};

console.log('\nExample 6: Nested Object Properties');

console.log(tester.name);
console.log(tester.skills.language);
console.log(tester.skills.tool);


// Example 7: Accessing Non-Existing Properties

console.log('\nExample 7: Non-Existing Properties');

console.log(employee.salary);//undefined
console.log(employee['department']);//undefined


// Example 8: Accessing Properties Using Dynamic Keys

const browser = {
  name: 'Chrome',
  version: 143,
  platform: 'Windows'
};

const key = 'version';
//It supports dynamic property access using variables.
console.log('\nExample 8: Dynamic Property Access');

console.log(browser[key]);


// Notes: Accessing Object Properties
//
// 1. Dot Notation
//    - Syntax: objectName.propertyName
//    - Used to access properties with valid identifier names.
//    - Simple and commonly used.
//
// 2. Bracket Notation
//    - Syntax: objectName['propertyName']
//    - Property names are written as strings or expressions.
//    - Required for property names containing spaces or special characters.
//
// 3. Dot Notation vs Bracket Notation
//    - Dot notation uses a fixed property name.
//    - Bracket notation can use a variable or expression.
//    - Example: objectName[key]
//    - If key contains 'name', bracket notation accesses the name property.
//
// 4. Dynamic Property Access
//    - Bracket notation supports dynamic property selection.
//    - Useful when property names are stored in variables.
//    - Commonly used in loops and data-driven automation.
//
// 5. Nested Object Access
//    - Nested properties can be accessed using chained notation.
//    - Example: tester.skills.tool
//    - Each intermediate property must exist unless optional chaining is used.
//
// 6. Non-Existing Properties
//    - Accessing a missing property returns undefined.
//    - It does not throw an error when the object itself exists.
//    - Accessing a property on undefined or null causes a TypeError.
//
// 7. Optional Chaining
//    - Syntax: objectName?.propertyName
//    - Prevents an error when the object is null or undefined.
//    - Returns undefined when the object is nullish.
//    - Example: tester?.skills?.tool
//
// 8. Object Properties in Playwright
//    - Test data can be accessed using dot notation.
//    - Dynamic test data can be accessed using bracket notation.
//    - Nested objects are useful for environment and configuration data.
//    - Example: testData.login.username