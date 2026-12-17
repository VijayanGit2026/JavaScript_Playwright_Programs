// Program: String Using Single and Double Quotes
// Concept: Understanding the difference between single and double quotes in JavaScript

console.log("===== Single Quotes vs Double Quotes =====\n");

// Example 1: Using single quotes
let singleQuote = 'Hello JavaScript';

console.log("Single Quotes:", singleQuote);

// Example 2: Using double quotes
let doubleQuote = "Hello JavaScript";

console.log("Double Quotes:", doubleQuote);

// Example 3: Single quotes inside a double-quoted string
let message1 = "Welcome to 'JavaScript'";

console.log("\nSingle Quotes Inside Double Quotes:", message1);

// Example 4: Double quotes inside a single-quoted string
let message2 = 'Welcome to "JavaScript"';

console.log("Double Quotes Inside Single Quotes:", message2);

// Example 5: Escaping single quotes
let message3 = 'It\'s a successful test';

console.log("\nEscaped Single Quote:", message3);

// Example 6: Escaping double quotes
let message4 = "He said, \"Test Passed\"";

console.log("Escaped Double Quote:", message4);

// Example 7: Checking data types
console.log("\nSingle Quote Type:", typeof singleQuote);
console.log("Double Quote Type:", typeof doubleQuote);

// Example 8: Comparing string values
console.log("\nSame String Value:", 'Hello' === "Hello"); // true

// Example 9: Strings are immutable
let language = "JavaScript";
console.log("\nOriginal String:", language);

language[0] = "j";

console.log("After Direct Character Change:", language);

// Example 10: String operation returns a new string
let newLanguage = language.toLowerCase();

console.log("Original String:", language);
console.log("New String:", newLanguage);

// Example 11: Reassigning a string variable
language = language.toLowerCase();

console.log("\nAfter Reassignment:", language);

// Notes: Single Quotes vs Double Quotes
//
// 1. JavaScript supports three ways to define strings.
//    - Single quotes: 'Hello'
//    - Double quotes: "Hello"
//    - Template literals: `Hello`
//
// 2. Single quotes and double quotes have the same basic behavior.
//    - Both create primitive string values.
//    - Both support escape characters.
//    - Both support string concatenation.
//    - Both produce the same typeof result: "string".
//
// 3. The main practical difference is handling quotation marks inside strings.
//    - Double quotes can contain single quotes without escaping.
//    - Single quotes can contain double quotes without escaping.
//    - Matching inner quotes must be escaped with a backslash.
//
// 4. Escape characters allow special characters inside strings.
//    - \' represents an escaped single quote.
//    - \" represents an escaped double quote.
//    - \\ represents a backslash.
//
// 5. JavaScript string values are compared by their content.
//    - 'Hello' === "Hello" returns true.
//    - The quote style does not change the string value.
//
// 6. Strings are primitive and immutable.
//    - String characters cannot be changed directly after creation.
//    - Example: language[0] = "j" does not change "JavaScript".
//    - String operations such as toLowerCase() return new strings.
//    - A variable can be reassigned to store the new string value.
//
// 7. Coding practice.
//    - Use a consistent quote style across a project.
//    - JavaScript formatters such as Prettier may convert quote styles.
//    - Shift + Alt + F in VS Code applies the configured formatter.
