// Program: Demonstrate promise all in JavaScript.
// Concept: This example explains promise all using a practical, beginner-friendly example.

const task = (name) => Promise.resolve(`${name} completed`);

async function runTasks() {
  const results = await Promise.all([task("Login"), task("Search"), task("Logout")]);
  console.log(results);
}

runTasks();
