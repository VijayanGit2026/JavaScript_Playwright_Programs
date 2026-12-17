// Program: Object Methods
// Concept: Understanding and defining functions as methods inside JavaScript objects

console.log('===== JavaScript Object Methods =====\n');

// Example 1: Object with a Method
//methodName: function () { }
const employee = {
  name: 'Vijay',
  role: 'Automation Tester',

  displayDetails: function () {
    console.log('Employee Name:', this.name);
    console.log('Employee Role:', this.role);
  }
};

console.log('Example 1: Object Method');
employee.displayDetails();


// Example 2: Method Using Function Shorthand
//methodName() { }
const browser = {
  name: 'Chrome',
  version: 143,

  displayBrowser() {
    console.log('Browser Name:', this.name);
    console.log('Browser Version:', this.version);
  }
};

console.log('\nExample 2: Method Shorthand');
browser.displayBrowser();


// Example 3: Method with Parameters
//methodName: function (param1, param2) { }
const calculator = {
  add: function (a, b) {
    return a + b;
  },

  multiply(a, b) {
    return a * b;
  }
};

console.log('\nExample 3: Methods with Parameters');
console.log('Addition:', calculator.add(10, 20));
console.log('Multiplication:', calculator.multiply(10, 20));


// Example 4: Method Returning a Value
//methodName: function () { return value; }
const tester = {
  name: 'Vijay',

  getName() {
    return this.name;
  }
};

console.log('\nExample 4: Method Returning a Value');
console.log(tester.getName());


// Example 5: Accessing Object Properties Using this
//methodName() { return this.property; }
const user = {
  firstName: 'Vijay',
  lastName: 'Kumar',

  getFullName() {
    return this.firstName + ' ' + this.lastName;
  }
};

console.log('\nExample 5: Using this Keyword');
console.log(user.getFullName());


// Example 6: Playwright Test Configuration Object
//methodName() { console.log(this.property); }
const testConfig = {
  browser: 'Chromium',
  environment: 'QA',
  retries: 2,

  displayConfig() {
    console.log('Browser:', this.browser);
    console.log('Environment:', this.environment);
    console.log('Retries:', this.retries);
  }
};

console.log('\nExample 6: Playwright Configuration Method');
testConfig.displayConfig();


// Notes: Object Methods
//
// 1. Object Methods
//    - A method is a function stored as an object property.
//    - Methods define actions or behavior associated with an object.
//    - Syntax: objectName.methodName()
//
// 2. Method Declaration
//    - Function expression syntax:
//      methodName: function () { }
//    - Method shorthand syntax:
//      methodName() { }
//    - Both can be used to define methods inside object literals.
//
// 3. Calling Object Methods
//    - Methods are called using dot or bracket notation.
//    - Example: employee.displayDetails()
//    - Example: employee['displayDetails']()
//
// 4. Parameters and Return Values
//    - Methods can accept parameters.
//    - Methods can return values using the return statement.
//    - A method without an explicit return returns undefined.
//
// 5. this Keyword
//    - In a regular object method call, this refers to the object
//      used as the method's receiver.
//    - Example: employee.displayDetails()
//      Here, this refers to employee.
//    - this can access other properties and methods of the object.
//
// 6. Arrow Functions and Object Methods
//    - Arrow functions do not have their own this binding.
//    - Using an arrow function as an object method can cause this
//      to refer to an outer context instead of the object.
//    - Regular functions and method shorthand are generally preferred
//      when the method needs this to access object properties.
//
// 7. Playwright Applications
//    - Objects can group configuration values and related methods.
//    - Methods can display, validate, or process test data.
//    - Page Object Model classes use methods to represent page actions.
//    - Example: loginPage.login(username, password)