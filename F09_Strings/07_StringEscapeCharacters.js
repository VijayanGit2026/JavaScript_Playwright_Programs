// Program: String Escape Characters
// Concept: Using escape characters to represent special characters inside strings

console.log("===== String Escape Characters =====\n");

// Example 1: Using escaped single quotes
let message1 = 'It\'s a successful test';

console.log("Single Quote:", message1);

// Example 2: Using escaped double quotes
let message2 = "He said, \"Test Passed\"";

console.log("\nDouble Quote:", message2);

// Example 3: Using newline escape character
let message3 = "Login Test\nSearch Test\nCheckout Test";

console.log("\nNewline Character:\n" + message3);

// Example 4: Using tab escape character
let message4 = "Name\tBrowser\tStatus";

console.log("\nTab Character:\n" + message4);

// Example 5: Using backslash escape character
let filePath = "D:\\Automation\\Playwright";

console.log("\nFile Path:", filePath);

// Example 6: Using carriage return
let message5 = "Hello\rJavaScript";

console.log("\nCarriage Return:", message5);

// Example 7: Using backspace
let message6 = "Hello\bWorld";

console.log("\nBackspace:", message6);

// Example 8: Using Unicode escape sequence
let message7 = "\u004A\u0061\u0076\u0061Script";

console.log("\nUnicode String:", message7);

// Example 9: Using escape characters in a string
let testDetails = "Test Name:\tLogin\nStatus:\tPassed";

console.log("\nTest Details:\n" + testDetails);

// Notes: String Escape Characters
//
// 1. Escape sequences represent special characters inside strings.
//    - They begin with a backslash (\).
//    - They allow characters that cannot be typed or used directly
//      in their normal form.
//
// 2. Common JavaScript escape sequences.
//    - \'  : Single quote
//    - \"  : Double quote
//    - \\  : Backslash
//    - \n  : Newline
//    - \t  : Horizontal tab
//    - \r  : Carriage return
//    - \b  : Backspace
//    - \f  : Form feed
//    - \v  : Vertical tab
//
// 3. Escape sequences can be used in single-quoted and double-quoted strings.
//    - Example: 'It\'s JavaScript'
//    - Example: "He said, \"Hello\""
//
// 4. Backslashes must be escaped when representing Windows file paths.
//    - Example: "D:\\Automation\\Playwright"
//    - Each \\ represents one actual backslash.
//
// 5. Unicode escape sequences represent characters using code values.
//    - Example: \u004A represents the character J.
//    - Unicode escape syntax uses four hexadecimal digits.
//
// 6. Escape characters affect the string content.
//    - \n creates a line break.
//    - \t inserts a tab character.
//    - The string length counts UTF-16 code units, including escape results.
//
// 7. Template literals also support escape sequences.
//    - Example: `Hello\nWorld`.
//    - Actual multiline template literals can contain line breaks directly.
//
// 8. Playwright automation applications.
//    - Representing Windows file paths.
//    - Creating multiline test messages.
//    - Formatting test data and output.
