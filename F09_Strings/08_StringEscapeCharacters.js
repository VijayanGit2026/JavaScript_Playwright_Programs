// Program: Demonstrate escape characters in JavaScript strings.
// Concept: Escape characters are used to represent special characters
// inside strings using a backslash (\).

console.log("===== STRING ESCAPE CHARACTERS =====\n");

// New line (\n)
let employeeDetails = "Employee Name: John\nEmployee Department: Testing";

console.log("===== NEW LINE =====");
console.log(employeeDetails);

// Tab (\t)
let employeeInformation = "Name:\tJohn\nDepartment:\tTesting";

console.log("\n===== TAB =====");
console.log(employeeInformation);

// Single quote (\')
let singleQuote = 'It\'s a JavaScript program.';

console.log("\n===== SINGLE QUOTE =====");
console.log(singleQuote);

// Double quote (\")
let doubleQuote = "He said, \"Welcome to JavaScript.\"";

console.log("\n===== DOUBLE QUOTE =====");
console.log(doubleQuote);

// Backslash (\\)
let filePath = "C:\\Users\\John\\Documents";

console.log("\n===== BACKSLASH =====");
console.log(filePath);

// Note: Escape characters allow special characters
// to be included inside JavaScript strings.
