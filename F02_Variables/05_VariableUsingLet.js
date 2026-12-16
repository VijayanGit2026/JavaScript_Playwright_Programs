// Program: Demonstrate variable declaration and usage with let in JavaScript.
// Concept: The let keyword is used to declare block-scoped variables that can be reassigned.

console.log("===== VARIABLE USING LET =====\n");

// Example 1: Declare and initialize a variable using let.
let testName = "Login";

console.log("Test Name:", testName);

// Example 2: Reassign a let variable.
let browserName = "Chrome";

console.log("\nInitial Browser:", browserName);

browserName = "Firefox";

console.log("Updated Browser:", browserName);

// Example 3: Demonstrate block scope.
if (true) {
  let testStatus = "Passed";

  console.log("\nTest Status inside block:", testStatus);
}

// The following line would cause a ReferenceError
// because testStatus is declared inside the if block.
// console.log("Test Status outside block:", testStatus);

// Example 4: Declare variables with the same name in different blocks.
{
  let testCount = 5;
  console.log("\nTest Count in first block:", testCount);
}

{
  let testCount = 10;
  console.log("Test Count in second block:", testCount);
}

// Example 5: Demonstrate that let cannot be redeclared in the same scope.
let testResult = "Started";

testResult = "Completed";

console.log("\nUpdated Test Result:", testResult);

// Notes: JavaScript let Keyword
//
// 1. let is a keyword used to declare variables.
//    - It is one of the three variable declaration keywords.
//    - The other two are var and const.
//
// 2. let is block-scoped.
//    - A variable is accessible only inside the block where
//      it is declared.
//    - A block is generally defined using curly braces {}.
//    - Examples include if, for, while and standalone blocks.
//
// 3. let supports reassignment.
//    - An existing let variable can be assigned a new value.
//    - Example: browserName = "Firefox";
//
// 4. let does not allow redeclaration in the same scope.
//    - Declaring the same variable name again in the same scope
//      causes a SyntaxError.
//    - The same name can be used in separate block scopes.
//
// 5. let is hoisted but remains in the Temporal Dead Zone (TDZ).
//    - Its declaration is processed before execution.
//    - It cannot be accessed before its declaration is evaluated.
//    - Accessing it in the TDZ causes a ReferenceError.
//
// 6. let can be declared without initialization.
//    - Its value is undefined until a value is assigned.
//
// 7. let is generally preferred over var in modern JavaScript.
//    - Use let when a variable needs reassignment.
//    - Use const when reassignment is not required.
//
// 8. In Playwright automation, let is useful for variables
//    whose values may change during execution, such as:
//    - Test results.
//    - Counters and loop variables.
//    - Values retrieved from web elements.
//    - Browser or test execution status.
