// Program: Global Scope
// Concept: Understanding global scope in JavaScript and accessing global variables

console.log('===== JavaScript Global Scope =====\n');

// Example 1: Declaring a Global Variable

var company = 'ABC Technologies';

console.log('Example 1: Global Variable');
console.log(company);


// Example 2: Accessing a Global Variable Inside a Function

var employeeName = 'Vijay';

function displayEmployee() {
  console.log('Employee Name:', employeeName);
}

console.log('\nExample 2: Global Variable Inside a Function');
displayEmployee();


// Example 3: Accessing a Global Variable Inside a Block

var browser = 'Chrome';

{
  console.log('\nExample 3: Global Variable Inside a Block');
  console.log(browser);
}


// Example 4: Updating a Global Variable Inside a Function

var role = 'Tester';

function updateRole() {
  role = 'Automation Tester';
}

console.log('\nExample 4: Before Updating');
console.log(role);

updateRole();

console.log('After Updating:', role);


// Example 5: Global Variable Access from Different Functions

var tool = 'Playwright';

function displayTool() {
  console.log('Tool:', tool);
}

function displayMessage() {
  console.log('Learning:', tool);
}

console.log('\nExample 5: Accessing Global Variable from Functions');

displayTool();
displayMessage();


// Example 6: Global Scope Using let and const

let language = 'JavaScript';
const framework = 'Playwright';

function displayTechnology() {
  console.log('Language:', language);
  console.log('Framework:', framework);
}

console.log('\nExample 6: Global let and const Variables');

displayTechnology();


// Example 7: Global Scope in Node.js Module

var nodeVariable = 'Node.js';

console.log('\nExample 7: Node.js Top-Level Variable');
console.log(nodeVariable);
console.log(globalThis.nodeVariable);


// Notes: Global Scope
//
// 1. Global Scope
//    - A variable declared in the global scope can be accessed
//      from different parts of the same script, subject to scope rules.
//    - Global variables are useful when data must be shared widely.
//    - Excessive global variables can cause naming conflicts
//      and make programs harder to maintain.
//
// 2. Global var
//    - A var declaration outside functions is global-scoped
//      in a classic browser script.
//    - In a classic browser script, a top-level var may become
//      a property of the global window object.
//    - In Node.js CommonJS modules, top-level var is module-scoped,
//      not a property of the global object.
//
// 3. Global let and const
//    - Top-level let and const in classic browser scripts are
//      global lexical bindings.
//    - They do not become properties of the window object.
//    - In Node.js modules, top-level let and const are module-scoped.
//
// 4. Accessing Global Variables
//    - Global variables can be accessed inside functions
//      and blocks unless shadowed by a local variable.
//    - A local variable with the same name takes precedence
//      within its own scope.
//
// 5. Updating Global Variables
//    - Global variables declared using var or let can be reassigned.
//    - const variables cannot be reassigned.
//    - Modifying shared global state can affect other functions.
//
// 6. Global Scope and Playwright
//    - Global constants can hold reusable test configuration.
//    - Shared test data may be declared at a wider scope.
//    - Prefer fixtures, modules, and controlled configuration
//      over unnecessary global variables.
//
// 7. Interview Points
//    - Global scope is the widest accessible scope in a script.
//    - Scope determines where a variable can be accessed.
//    - Global scope behavior differs between browser scripts
//      and Node.js modules.