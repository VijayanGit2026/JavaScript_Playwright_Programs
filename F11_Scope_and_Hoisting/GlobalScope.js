// Program: Demonstrate global scope in JavaScript.
// Concept: This example explains global scope using a practical, beginner-friendly example.

console.log("===== GLOBAL SCOPE =====\n");

const baseURL = "https://example.com";
function showURL() {
  console.log("Inside function:", baseURL);
}
showURL();
console.log("Outside function:", baseURL);
