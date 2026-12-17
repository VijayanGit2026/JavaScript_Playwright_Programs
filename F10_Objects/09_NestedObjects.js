// Program: Nested Objects
// Concept: Storing and accessing objects inside other JavaScript objects

console.log('===== JavaScript Nested Objects =====\n');

// Example 1: Basic Nested Object

const employee = {
  name: 'Vijay',
  age: 30,
  address: {
    city: 'Chennai',
    state: 'Tamil Nadu',
    country: 'India'
  }
};

console.log('Example 1: Nested Object');
console.log(employee);


// Example 2: Accessing Nested Object Properties

console.log('\nExample 2: Accessing Nested Properties');

console.log('Employee Name:', employee.name);
console.log('City:', employee.address.city);
console.log('State:', employee.address.state);
console.log('Country:', employee.address.country);


// Example 3: Nested Objects with Multiple Levels

const tester = {
  name: 'Vijay',
  job: {
    role: 'Automation Tester',
    company: {
      name: 'ABC Technologies',
      location: 'Chennai'
    }
  }
};

console.log('\nExample 3: Multiple Levels of Nesting');

console.log('Name:', tester.name);
console.log('Role:', tester.job.role);
console.log('Company:', tester.job.company.name);
console.log('Location:', tester.job.company.location);


// Example 4: Updating Nested Object Properties

console.log('\nExample 4: Updating Nested Properties');

tester.job.role = 'Senior Automation Tester';
tester.job.company.location = 'Bangalore';

console.log(tester);


// Example 5: Adding Properties to Nested Objects

console.log('\nExample 5: Adding Nested Properties');

tester.job.experience = 5;
tester.job.company.industry = 'IT';

console.log(tester);


// Example 6: Deleting Nested Object Properties

console.log('\nExample 6: Deleting Nested Properties');

delete tester.job.company.location;

console.log(tester);


// Example 7: Nested Object with Playwright Test Data

const testData = {
  login: {
    username: 'testuser',
    password: 'test123'
  },
  browser: {
    name: 'Chrome',
    version: 143
  },
  environment: {
    url: 'https://example.com',
    type: 'QA'
  }
};

console.log('\nExample 7: Playwright Test Data');

console.log('Username:', testData.login.username);
console.log('Password:', testData.login.password);
console.log('Browser:', testData.browser.name);
console.log('Environment:', testData.environment.type);
console.log('URL:', testData.environment.url);


// Example 8: Optional Chaining with Nested Objects

const user = {
  name: 'Vijay',
  contact: {
    city: 'Chennai'
  }
};

console.log('\nExample 8: Optional Chaining');

console.log(user.contact?.city);//Chennai
console.log(user.contact?.phone);//undefined
console.log(user.address?.city);//undefined


// Notes: Nested Objects
//
// 1. Nested Objects
//    - A nested object is an object stored as a property
//      value inside another object.
//    - Nested objects help organize related structured data.
//    - Example: address: { city: 'Chennai' }
//
// 2. Accessing Nested Properties
//    - Use dot notation to access nested properties.
//    - Syntax: objectName.propertyName.nestedProperty
//    - Example: employee.address.city
//    - Bracket notation can also be used.
//    - Example: employee['address']['city']
//
// 3. Multiple Levels of Nesting
//    - Objects can contain other objects at multiple levels.
//    - Each level is accessed using chained notation.
//    - Example: tester.job.company.name
//
// 4. Updating Nested Properties
//    - Existing nested property values can be changed.
//    - Example: tester.job.role = 'Senior Automation Tester'
//
// 5. Adding and Deleting Nested Properties
//    - New properties can be added to nested objects.
//    - Existing nested properties can be removed using delete.
//    - Example: delete tester.job.company.location
//
// 6. Optional Chaining
//    - Syntax: objectName?.propertyName
//    - Prevents an error when the value before ?. is null or undefined.
//    - Returns undefined when the optional chain encounters nullish data.
//    - Useful when nested properties may be missing.
//
// 7. Nested Objects and Reference Behavior
//    - Objects are reference types.
//    - Assigning an object to another variable copies its reference,
//      not an independent copy of the object.
//    - Changes through one reference may affect the same object.
//
// 8. Playwright Applications
//    - Nested objects are useful for organizing login credentials.
//    - Browser settings and environment configuration can be grouped.
//    - Test data can represent users, addresses, and application details.
//    - Example: testData.login.username
//    - Structured test data improves readability and maintainability.