// Program: Demonstrate default parameters in JavaScript.
// Concept: Default parameters provide predefined values when arguments are omitted or undefined.

console.log("===== DEFAULT PARAMETERS =====\n");

// Example 1: Function with one default parameter
function greetUser(userName = "Guest") {
  console.log("Welcome,", userName);
}

// Calling with an argument
greetUser("John");

// Calling without an argument
greetUser();

// Example 2: Function with multiple default parameters
function displayUserDetails(userName = "Guest", userRole = "Tester") {
  console.log("User Name:", userName);
  console.log("User Role:", userRole);
}

displayUserDetails("David", "Admin");

console.log("\nUsing default values:");
displayUserDetails();

// Example 3: Passing undefined uses the default value
greetUser(undefined);

// Example 4: Passing null does not use the default value
greetUser(null);

// Example 5: Practical automation example
function openWebsite(url = "https://example.com") {
  console.log("Opening Website:", url);
}

openWebsite();
openWebsite("https://playwright.dev");

// Notes: Default Parameters
//
// 1. Default parameters provide predefined values to function parameters.
//
// 2. Syntax:
//    function functionName(parameter = defaultValue) {
//      // Statements
//    }
//
// 3. A default value is used when:
//    - The argument is omitted.
//    - The argument is explicitly undefined.
//
// 4. A default value is not used when:
//    - null is passed.
//    - 0 is passed.
//    - false is passed.
//    - An empty string ("") is passed.
//
// 5. A function can have multiple default parameters.
//
// 6. Default parameters are evaluated when the function is called.
//
// 7. Parameters can use earlier parameters in their default expressions.
//    - A parameter cannot access a later parameter before initialization.
//
// 8. Default parameters reduce the need for manually checking
//    whether an argument was supplied.
//
// 9. In Playwright automation, default parameters are useful for:
//    - Providing default URLs.
//    - Setting default browser options.
//    - Supplying default test data.
//    - Reusing functions with optional inputs.
