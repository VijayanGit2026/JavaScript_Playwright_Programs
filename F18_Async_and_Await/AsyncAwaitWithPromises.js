// Program: Demonstrate async await with promises in JavaScript.
// Concept: This example explains async await with promises using a practical, beginner-friendly example.

async function getTestData() {
  return { testName: "Login", status: "Ready" };
}

async function run() {
  const data = await getTestData();
  console.log(data);
}

run().catch(console.error);
