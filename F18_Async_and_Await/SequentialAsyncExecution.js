// Program: Demonstrate sequential async execution in JavaScript.
// Concept: This example explains sequential async execution using a practical, beginner-friendly example.

const task = async (name) => `${name} completed`;

async function runTasks() {
  const login = await task("Login");
  console.log(login);
  const search = await task("Search");
  console.log(search);
}

runTasks();
