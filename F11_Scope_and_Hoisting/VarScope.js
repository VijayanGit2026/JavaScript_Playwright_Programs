// Program: Demonstrate var scope in JavaScript.
// Concept: This example explains var scope using a practical, beginner-friendly example.

console.log("===== VAR SCOPE =====\n");

if (true) {
  var result = "Visible outside the block";
}
console.log(result);
