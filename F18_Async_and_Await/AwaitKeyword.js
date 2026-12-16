// Program: Demonstrate await keyword in JavaScript.
// Concept: This example explains await keyword using a practical, beginner-friendly example.

async function getTestData() {
  return { testName: "Login", status: "Ready" };
}

async function run() {
  const data = await getTestData();
  console.log(data);
}

run().catch(console.error);
