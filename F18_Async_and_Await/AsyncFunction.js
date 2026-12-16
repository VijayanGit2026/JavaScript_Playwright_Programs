// Program: Demonstrate async function in JavaScript.
// Concept: This example explains async function using a practical, beginner-friendly example.

async function getTestData() {
  return { testName: "Login", status: "Ready" };
}

async function run() {
  const data = await getTestData();
  console.log(data);
}

run().catch(console.error);
